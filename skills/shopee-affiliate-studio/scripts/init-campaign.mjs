import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const VIDEO_EXTS = new Set([".mp4", ".mov", ".webm", ".mkv", ".m4v"]);

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "product-campaign";
}

function probeVideo(filePath) {
  try {
    const raw = execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate",
        "-of",
        "json",
        filePath,
      ],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    );
    const parsed = JSON.parse(raw);
    const video = (parsed.streams || []).find((s) => s.codec_type === "video");
    const audio = (parsed.streams || []).find((s) => s.codec_type === "audio");
    const duration = Number(parsed.format?.duration || 0);
    return {
      probed: true,
      width: video?.width ?? null,
      height: video?.height ?? null,
      fps: video?.r_frame_rate ?? null,
      codec: video?.codec_name ?? null,
      hasAudio: Boolean(audio),
      durationSec: Number.isFinite(duration) ? Number(duration.toFixed(2)) : 0,
      sizeBytes: Number(parsed.format?.size || fs.statSync(filePath).size),
    };
  } catch {
    const stat = fs.statSync(filePath);
    return {
      probed: false,
      width: null,
      height: null,
      fps: null,
      codec: null,
      hasAudio: null,
      durationSec: null,
      sizeBytes: stat.size,
    };
  }
}

function runInit(campaignDirArg, productName, force) {
  if (!campaignDirArg || !productName) {
    console.error(
      'Usage: node scripts/init-campaign.mjs init "<campaignDir>" "<Product Name>" [--force]',
    );
    process.exit(1);
  }
  const campaignDir = path.resolve(process.cwd(), campaignDirArg);
  const subdirs = ["photos", "raw", "plan", "out"];
  for (const sub of subdirs) {
    fs.mkdirSync(path.join(campaignDir, sub), { recursive: true });
  }

  const campaignJsonPath = path.join(campaignDir, "plan", "campaign.json");
  if (!fs.existsSync(campaignJsonPath) || force) {
    const starter = {
      campaignId: slugify(productName),
      createdAt: new Date().toISOString(),
      language: "id-ID",
      product: {
        name: productName,
        category: "",
        priceDisplay: "",
        targetAudience: "",
        photoFiles: [],
        sellingPoints: [],
        painPoints: [],
      },
      requiredRawClips: [],
      videos: [],
    };
    fs.writeFileSync(
      campaignJsonPath,
      JSON.stringify(starter, null, 2) + "\n",
      "utf8",
    );
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        action: "init",
        campaignDir,
        subdirs,
        campaignJsonPath,
      },
      null,
      2,
    ),
  );
}

function runCheckRaw(campaignDirArg) {
  if (!campaignDirArg) {
    console.error(
      'Usage: node scripts/init-campaign.mjs check-raw "<campaignDir>"',
    );
    process.exit(1);
  }
  const campaignDir = path.resolve(process.cwd(), campaignDirArg);
  const rawDir = path.join(campaignDir, "raw");
  const campaignJsonPath = path.join(campaignDir, "plan", "campaign.json");

  if (!fs.existsSync(rawDir)) {
    console.error(`Raw directory not found: ${rawDir}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(rawDir)
    .filter((name) => VIDEO_EXTS.has(path.extname(name).toLowerCase()))
    .sort();

  const inspected = files.map((name) => {
    const fullPath = path.join(rawDir, name);
    const info = probeVideo(fullPath);
    const warnings = [];
    if (info.sizeBytes === 0) warnings.push("empty_file");
    if (info.probed) {
      if (info.width && info.height && info.width > info.height) {
        warnings.push("not_vertical_9x16");
      }
      if (info.durationSec !== null && info.durationSec < 1.5) {
        warnings.push("too_short_under_1.5s");
      }
    }
    return {
      filename: `raw/${name}`,
      ...info,
      warnings,
    };
  });

  const missingRequired = [];
  if (fs.existsSync(campaignJsonPath)) {
    const campaign = JSON.parse(fs.readFileSync(campaignJsonPath, "utf8"));
    const presentSet = new Set(inspected.map((c) => c.filename));
    for (const req of campaign.requiredRawClips || []) {
      const normalized = req.filename.replace(/\\/g, "/");
      if (!presentSet.has(normalized)) {
        missingRequired.push(normalized);
      }
    }
  }

  const summary = {
    ok: missingRequired.length === 0,
    action: "check-raw",
    campaignDir,
    foundCount: inspected.length,
    missingRequired,
    clips: inspected,
  };

  console.log(JSON.stringify(summary, null, 2));
}

function main() {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const cleanArgs = args.filter((a) => !a.startsWith("--"));
  const [command, campaignDir, ...rest] = cleanArgs;

  if (command === "init") {
    runInit(campaignDir, rest.join(" "), force);
    return;
  }
  if (command === "check-raw") {
    runCheckRaw(campaignDir);
    return;
  }

  console.error(
    "Unknown command. Use: init <campaignDir> <Product Name> [--force] OR check-raw <campaignDir>",
  );
  process.exit(1);
}

main();
