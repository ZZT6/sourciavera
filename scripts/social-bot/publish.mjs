#!/usr/bin/env node
/**
 * SourciaVera Official API Auto-Publisher (Facebook Page + X / Twitter)
 *
 * Uses Meta Graph API v21.0+ for Facebook Pages (photo post + delayed first comment)
 * and official X API via `twitter-api-v2` (OAuth 1.0a media upload + threaded replies).
 * Zero browser automation. Dedup state is persisted separately on the orphan branch
 * `social-state` as `published-log.json` (never committed back to `main`).
 *
 * Flags:
 *   --dry-run        Validate schedule, media files, env var presence, and log logic without calling APIs
 *   --id=<TASK_ID>   Run only a specific schedule item (overrides publish_at_utc time gate)
 *   --log=<PATH>     Path to published-log.json (default: social-state/published-log.json or .social-state/published-log.json)
 *   --schedule=<PATH> Path to schedule.json (default: social-queue/schedule.json)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');

const GRAPH_VERSION = process.env.FB_GRAPH_VERSION || 'v21.0';
const FB_COMMENT_DELAY_MS = 5000;
const X_THREAD_DELAY_MS = 3000;

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    taskId: null,
    schedulePath: path.join(REPO_ROOT, 'social-queue', 'schedule.json'),
    logPath: path.join(REPO_ROOT, '.social-state', 'published-log.json'),
  };
  for (const a of argv) {
    if (a === '--dry-run') opts.dryRun = true;
    else if (a.startsWith('--id=')) opts.taskId = a.slice('--id='.length).trim();
    else if (a.startsWith('--log=')) opts.logPath = path.resolve(a.slice('--log='.length).trim());
    else if (a.startsWith('--schedule=')) opts.schedulePath = path.resolve(a.slice('--schedule='.length).trim());
  }
  return opts;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function mimeFromPath(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  return 'application/octet-stream';
}

function loadJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function saveJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function validateTask(task) {
  const errs = [];
  if (!task.id || typeof task.id !== 'string') errs.push('missing id');
  if (!['fb', 'x'].includes(task.platform)) errs.push(`invalid platform: ${task.platform}`);
  if (!task.publish_at_utc || Number.isNaN(Date.parse(task.publish_at_utc))) {
    errs.push(`invalid publish_at_utc: ${task.publish_at_utc}`);
  }
  if (!task.image) {
    errs.push('missing image path');
  } else {
    const absImg = path.join(REPO_ROOT, task.image);
    if (!fs.existsSync(absImg)) {
      errs.push(`image not found: ${task.image}`);
    } else if (fs.statSync(absImg).size === 0) {
      errs.push(`image is empty: ${task.image}`);
    }
  }
  if (task.platform === 'fb') {
    if (!task.message || !task.message.trim()) errs.push('fb task missing message');
    if (/https?:\/\//i.test(task.message || '')) errs.push('fb message body must not contain URLs');
    if (!task.first_comment || !task.first_comment.trim()) errs.push('fb task missing first_comment');
  } else if (task.platform === 'x') {
    if (!Array.isArray(task.tweets) || task.tweets.length === 0) {
      errs.push('x task missing tweets array');
    } else {
      task.tweets.forEach((tw, idx) => {
        const t = String(tw || '').trim();
        if (!t) errs.push(`x tweet ${idx + 1} is empty`);
        if (t.length > 260) errs.push(`x tweet ${idx + 1} exceeds 260 chars (${t.length})`);
        if (idx === 0 && /https?:\/\//i.test(t)) errs.push('x tweet 1 must not contain URL');
        if (idx < task.tweets.length - 1 && /https?:\/\//i.test(t)) {
          errs.push(`x tweet ${idx + 1} (non-final) contains URL`);
        }
        if (/(?:^|\s)#\w+/.test(t)) errs.push(`x tweet ${idx + 1} contains hashtag`);
      });
    }
  }
  return errs;
}

function getEnvStatus() {
  const fbKeys = ['FB_PAGE_ID', 'FB_PAGE_ACCESS_TOKEN'];
  const xKeys = ['X_API_KEY', 'X_API_SECRET', 'X_ACCESS_TOKEN', 'X_ACCESS_TOKEN_SECRET'];
  return {
    fbReady: fbKeys.every((k) => Boolean(process.env[k] && process.env[k].trim())),
    fbMissing: fbKeys.filter((k) => !process.env[k] || !process.env[k].trim()),
    xReady: xKeys.every((k) => Boolean(process.env[k] && process.env[k].trim())),
    xMissing: xKeys.filter((k) => !process.env[k] || !process.env[k].trim()),
  };
}

// ---------------------------------------------------------------------------
// Facebook Page Publisher — Meta Graph API v21.0+
// ---------------------------------------------------------------------------
async function publishFacebook(task) {
  const pageId = process.env.FB_PAGE_ID?.trim();
  const accessToken = process.env.FB_PAGE_ACCESS_TOKEN?.trim();
  if (!pageId || !accessToken) {
    throw new Error('Missing FB_PAGE_ID or FB_PAGE_ACCESS_TOKEN');
  }

  const absImg = path.join(REPO_ROOT, task.image);
  const imgBuf = fs.readFileSync(absImg);
  const mime = mimeFromPath(absImg);

  const form = new FormData();
  form.append('source', new Blob([imgBuf], { type: mime }), path.basename(absImg));
  form.append('message', task.message);
  form.append('published', 'true');
  form.append('access_token', accessToken);

  const uploadUrl = `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(pageId)}/photos`;
  const uploadRes = await fetch(uploadUrl, { method: 'POST', body: form });
  const uploadJson = await uploadRes.json().catch(() => ({}));

  if (!uploadRes.ok || uploadJson.error) {
    const errMsg = uploadJson?.error?.message || `HTTP ${uploadRes.status}`;
    throw new Error(`FB photo upload failed: ${errMsg}`);
  }

  // Must use post_id (NOT photo id) when posting the first comment
  const postId = uploadJson.post_id;
  if (!postId) {
    throw new Error(
      `FB upload succeeded (photo id=${uploadJson.id || 'unknown'}) but response lacked post_id`
    );
  }

  console.log(`  [FB] Uploaded photo (photo_id=${uploadJson.id}, post_id=${postId}). Waiting ${FB_COMMENT_DELAY_MS / 1000}s before first comment...`);
  await sleep(FB_COMMENT_DELAY_MS);

  const commentBody = new URLSearchParams({
    message: task.first_comment,
    access_token: accessToken,
  });
  const commentUrl = `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(postId)}/comments`;
  const commentRes = await fetch(commentUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: commentBody.toString(),
  });
  const commentJson = await commentRes.json().catch(() => ({}));

  if (!commentRes.ok || commentJson.error) {
    const errMsg = commentJson?.error?.message || `HTTP ${commentRes.status}`;
    throw new Error(`FB first comment failed on post_id=${postId}: ${errMsg}`);
  }

  return {
    post_id: postId,
    photo_id: uploadJson.id || null,
    comment_id: commentJson.id || null,
    url: `https://www.facebook.com/${postId.replace('_', '/posts/')}`,
  };
}

// ---------------------------------------------------------------------------
// X (Twitter) Publisher — Official API via twitter-api-v2 (OAuth 1.0a)
// ---------------------------------------------------------------------------
async function publishX(task) {
  const appKey = process.env.X_API_KEY?.trim();
  const appSecret = process.env.X_API_SECRET?.trim();
  const accessToken = process.env.X_ACCESS_TOKEN?.trim();
  const accessSecret = process.env.X_ACCESS_TOKEN_SECRET?.trim();
  if (!appKey || !appSecret || !accessToken || !accessSecret) {
    throw new Error('Missing one or more X API OAuth 1.0a credentials');
  }

  const { TwitterApi } = await import('twitter-api-v2');
  const client = new TwitterApi({ appKey, appSecret, accessToken, accessSecret });

  const absImg = path.join(REPO_ROOT, task.image);
  const mediaId = await client.v1.uploadMedia(absImg);
  console.log(`  [X] Uploaded media (${path.basename(absImg)} -> media_id=${mediaId})`);

  const tweetIds = [];
  let prevId = null;

  for (let i = 0; i < task.tweets.length; i++) {
    const text = task.tweets[i].trim();
    const payload = { text };
    if (i === 0) {
      payload.media = { media_ids: [mediaId] };
    } else {
      payload.reply = { in_reply_to_tweet_id: prevId };
      console.log(`  [X] Waiting ${X_THREAD_DELAY_MS / 1000}s before reply ${i + 1}/${task.tweets.length}...`);
      await sleep(X_THREAD_DELAY_MS);
    }

    const res = await client.v2.tweet(payload);
    const tid = res?.data?.id;
    if (!tid) {
      throw new Error(`X tweet ${i + 1}/${task.tweets.length} returned no data.id`);
    }
    tweetIds.push(tid);
    prevId = tid;
    console.log(`  [X] Posted ${i + 1}/${task.tweets.length}: tweet_id=${tid}`);
  }

  return {
    post_id: tweetIds[0],
    tweet_ids: tweetIds,
    url: `https://x.com/i/status/${tweetIds[0]}`,
  };
}

// ---------------------------------------------------------------------------
// Main Runner
// ---------------------------------------------------------------------------
async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();

  console.log(`SourciaVera Social Bot | mode=${opts.dryRun ? 'DRY-RUN' : 'LIVE'} | now=${nowIso}`);
  console.log(`  schedule: ${opts.schedulePath}`);
  console.log(`  log:      ${opts.logPath}`);
  if (opts.taskId) console.log(`  filter:   --id=${opts.taskId}`);

  if (!fs.existsSync(opts.schedulePath)) {
    throw new Error(`Schedule file not found: ${opts.schedulePath}`);
  }

  const schedule = loadJson(opts.schedulePath, []);
  if (!Array.isArray(schedule)) {
    throw new Error('schedule.json must be an array');
  }

  const log = loadJson(opts.logPath, { updated_at: null, published: {} });
  if (!log.published || typeof log.published !== 'object') log.published = {};

  // Always validate the entire schedule first
  const seenIds = new Set();
  let schemaErrors = 0;
  for (const task of schedule) {
    const errs = validateTask(task);
    if (seenIds.has(task.id)) errs.push('duplicate id');
    seenIds.add(task.id);
    if (errs.length > 0) {
      schemaErrors += errs.length;
      console.error(`[SCHEMA ERROR] ${task.id || '<no-id>'}: ${errs.join('; ')}`);
    }
  }

  const env = getEnvStatus();
  console.log(`\nCredentials status:`);
  console.log(`  FB: ${env.fbReady ? 'READY' : `MISSING (${env.fbMissing.join(', ')})`}`);
  console.log(`  X : ${env.xReady ? 'READY' : `MISSING (${env.xMissing.join(', ')})`}`);

  console.log(`\nSchedule validation: ${schedule.length} task(s), ${schemaErrors} error(s)`);
  if (schemaErrors > 0) {
    process.exitCode = 1;
    return;
  }

  // Select candidate tasks
  let candidates;
  if (opts.taskId) {
    candidates = schedule.filter((t) => t.id === opts.taskId);
    if (candidates.length === 0) {
      throw new Error(`No task found with id="${opts.taskId}"`);
    }
  } else {
    candidates = schedule.filter((t) => {
      const due = Date.parse(t.publish_at_utc) <= nowMs;
      const done = Boolean(log.published[t.id]);
      return due && !done;
    });
  }

  // In dry-run, show full schedule table + candidate selection
  if (opts.dryRun) {
    console.log('\nFull schedule preview:');
    for (const t of [...schedule].sort((a, b) => a.publish_at_utc.localeCompare(b.publish_at_utc))) {
      const isDone = Boolean(log.published[t.id]);
      const isDue = Date.parse(t.publish_at_utc) <= nowMs;
      const state = isDone ? 'PUBLISHED' : isDue ? 'DUE' : 'FUTURE';
      const imgSize = Math.round(fs.statSync(path.join(REPO_ROOT, t.image)).size / 1024);
      const extra =
        t.platform === 'fb'
          ? `msg=${t.message.length}c, comment=OK`
          : `tweets=${t.tweets.length}, max=${Math.max(...t.tweets.map((s) => s.trim().length))}c`;
      console.log(`  [${state.padEnd(9)}] ${t.publish_at_utc} | ${t.platform.toUpperCase().padEnd(2)} | ${t.id.padEnd(10)} | img=${imgSize}KB | ${extra}`);
    }
    console.log(`\nCandidates to run right now: ${candidates.length}`);
    for (const c of candidates) {
      console.log(`  - [DRY-RUN WOULD PUBLISH] ${c.id} (${c.platform}) -> ${c.image}`);
    }
    console.log('\nDRY-RUN COMPLETE: 0 schema errors, 0 API calls made.');
    return;
  }

  // Live publishing mode
  if (candidates.length === 0) {
    console.log('\nNo due unpublished tasks at this time.');
    return;
  }

  let succeeded = 0;
  let failed = 0;

  for (const task of candidates) {
    if (log.published[task.id] && !opts.taskId) {
      console.log(`[SKIP] ${task.id} already published`);
      continue;
    }
    console.log(`\n[PUBLISH] ${task.id} (${task.platform.toUpperCase()}) scheduled=${task.publish_at_utc}`);
    try {
      const result =
        task.platform === 'fb' ? await publishFacebook(task) : await publishX(task);

      log.published[task.id] = {
        id: task.id,
        platform: task.platform,
        published_at_utc: new Date().toISOString(),
        scheduled_at_utc: task.publish_at_utc,
        ...result,
      };
      log.updated_at = new Date().toISOString();
      saveJson(opts.logPath, log);

      console.log(`  [SUCCESS] ${task.id} -> ${result.url}`);
      succeeded++;
    } catch (err) {
      // Do NOT record failure in published-log.json; continue processing remaining tasks
      console.error(`  [FAILED] ${task.id}: ${err?.message || err}`);
      if (err?.data) console.error('  API detail:', JSON.stringify(err.data));
      failed++;
    }
  }

  console.log(`\nBatch finished: succeeded=${succeeded}, failed=${failed}`);
  if (failed > 0 && succeeded === 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[FATAL]', err?.message || err);
  process.exit(1);
});
