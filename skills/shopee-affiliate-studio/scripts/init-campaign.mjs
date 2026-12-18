import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const VIDEO_EXTS = new Set([".mp4", ".mov", ".webm", ".mkv", ".m4v"]);

function slugify(value) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "product-campaign"
  );
}

function extractRawRef(visualSource) {
  if (!visualSource || typeof visualSource !== "string") return null;
  const normalized = visualSource.replace(/\\/g, "/").trim();
  const match = normalized.match(/^(raw\/[^\s(]+)/i);
  return match ? match[1] : null;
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

function auditAntiDuplicate(campaign) {
  const errors = [];
  const warnings = [];
  const reqMap = new Map();
  const spots = new Set();
  const cameraZones = new Set();
  const cameraMoves = new Set();
  const studioMode = campaign.studioMode || "single-mini-studio";

  for (const req of campaign.requiredRawClips || []) {
    const fname = req.filename.replace(/\\/g, "/");
    reqMap.set(fname, req);
    if (req.spot) spots.add(req.spot.trim());
    if (req.cameraZone) cameraZones.add(req.cameraZone.trim());
    if (req.cameraMove) cameraMoves.add(req.cameraMove.trim());
  }

  const clipVideos = new Map();
  const openingClipVideos = new Map();
  const activeVideos = (campaign.videos || []).filter(
    (v) => v.status !== "skipped",
  );

  for (const video of activeVideos) {
    const usedInVideo = new Set();
    for (const rawRef of video.rawClips || []) {
      const normalized = rawRef.replace(/\\/g, "/");
      usedInVideo.add(normalized);
    }
    for (const beat of video.beats || []) {
      const ref = extractRawRef(beat.visualSource);
      if (!ref) continue;
      usedInVideo.add(ref);
      if (beat.startSec === 0) {
        const openers = openingClipVideos.get(ref) || [];
        openers.push(video.id);
        openingClipVideos.set(ref, openers);
      }
    }
    for (const fname of usedInVideo) {
      const list = clipVideos.get(fname) || [];
      list.push(video.id);
      clipVideos.set(fname, list);
    }
  }

  for (const [fname, videoIds] of openingClipVideos.entries()) {
    if (videoIds.length > 1) {
      errors.push(
        `Opening hook clip "${fname}" reused at startSec=0 across ${videoIds.length} videos (${videoIds.join(", ")}); must be unique per video.`,
      );
    }
  }

  const clipUsage = {};
  for (const [fname, videoIds] of clipVideos.entries()) {
    clipUsage[fname] = videoIds;
    const req = reqMap.get(fname);
    const defaultCap = req?.role === "hook" ? 1 : 2;
    const cap = req?.maxUses ?? defaultCap;
    if (videoIds.length > cap) {
      errors.push(
        `Clip "${fname}" (role=${req?.role ?? "unregistered"}) used in ${videoIds.length} videos (${videoIds.join(", ")}), exceeding maxUses=${cap}.`,
      );
    }
    if (req?.role === "hook" && videoIds.length > 1) {
      errors.push(
        `Hook clip "${fname}" is marked role="hook" and cannot appear in >1 video (${videoIds.join(", ")}).`,
      );
    }
  }

  if (campaign.faceless === false) {
    warnings.push("Campaign has faceless=false; skill default is faceless=true.");
  }
  if (studioMode === "multi-spot") {
    if (activeVideos.length >= 6 && spots.size < 3) {
      warnings.push(
        `Only ${spots.size} distinct spot(s) across ${activeVideos.length} videos; shoot across >= 3 distinct spots in multi-spot mode.`,
      );
    }
  } else {
    if (activeVideos.length >= 6 && cameraZones.size < 3) {
      warnings.push(
        `Only ${cameraZones.size} distinct cameraZone(s) across ${activeVideos.length} videos; rotate >= 3 camera height zones (Eye-Level, 45° POV, 90° Top-Down, Macro 2x) inside the mini-studio.`,
      );
    }
    if (activeVideos.length >= 6 && cameraMoves.size < 5) {
      warnings.push(
        `Only ${cameraMoves.size} distinct cameraMove(s) across ${activeVideos.length} videos; use >= 5 distinct camera movements inside the mini-studio to maximize retention & prevent Shopee duplicate detection.`,
      );
    }
  }

  return {
    passed: errors.length === 0,
    faceless: campaign.faceless !== false,
    studioMode,
    distinctSpots: spots.size,
    distinctCameraZones: cameraZones.size,
    distinctCameraMoves: cameraMoves.size,
    errors,
    warnings,
    clipUsage,
  };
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
      faceless: true,
      studioMode: "single-mini-studio",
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
  let antiDuplicate = null;
  if (fs.existsSync(campaignJsonPath)) {
    const campaign = JSON.parse(fs.readFileSync(campaignJsonPath, "utf8"));
    const presentSet = new Set(inspected.map((c) => c.filename));
    for (const req of campaign.requiredRawClips || []) {
      const normalized = req.filename.replace(/\\/g, "/");
      if (!presentSet.has(normalized)) {
        missingRequired.push(normalized);
      }
    }
    antiDuplicate = auditAntiDuplicate(campaign);
  }

  const summary = {
    ok: missingRequired.length === 0 && (antiDuplicate?.passed ?? true),
    action: "check-raw",
    campaignDir,
    foundCount: inspected.length,
    missingRequired,
    antiDuplicate,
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
