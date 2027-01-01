#!/usr/bin/env node
/**
 * Backup all images from Vercel Blob storage
 * Run: node scripts/backup-blob.mjs
 * 
 * Requires BLOB_READ_WRITE_TOKEN in .env
 */

import { list } from "@vercel/blob";
import { createWriteStream, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

// Load env
dotenv.config();

const BACKUP_DIR = "./blob-backup";

async function downloadFile(blob, filepath) {
  const dir = dirname(filepath);
  
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  
  // Use the stream from the blob result
  if (blob.stream) {
    const arrayBuffer = await new Response(blob.stream).arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    await new Promise((resolve, reject) => {
      const stream = createWriteStream(filepath);
      stream.write(buffer);
      stream.end();
      stream.on("finish", resolve);
      stream.on("error", reject);
    });
  } else {
    throw new Error("No stream available");
  }
  
  console.log(`  ✓ Downloaded: ${filepath}`);
}

async function main() {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    console.error("Error: BLOB_READ_WRITE_TOKEN not found in environment");
    process.exit(1);
  }

  console.log("Listing all blobs from Vercel storage...\n");

  let cursor;
  let allBlobs = [];
  let page = 1;

  do {
    const result = await list({ token, cursor, limit: 1000 });
    allBlobs = allBlobs.concat(result.blobs);
    cursor = result.cursor;
    console.log(`Page ${page}: Found ${result.blobs.length} blobs (total: ${allBlobs.length})`);
    page++;
  } while (cursor);

  console.log(`\nTotal blobs found: ${allBlobs.length}`);

  if (allBlobs.length === 0) {
    console.log("No blobs to backup.");
    return;
  }

  // Create backup directory
  if (!existsSync(BACKUP_DIR)) {
    mkdirSync(BACKUP_DIR, { recursive: true });
  }

  console.log(`\nDownloading to ${BACKUP_DIR}/...\n`);

  let downloaded = 0;
  let failed = 0;

  const { get } = await import("@vercel/blob");

  for (const blob of allBlobs) {
    try {
      // Extract pathname from URL
      const url = new URL(blob.url);
      const pathname = decodeURIComponent(url.pathname.slice(1)); // Remove leading /
      const filepath = join(BACKUP_DIR, pathname);
      
      // Get blob with stream
      const result = await get(pathname, { token, access: "private" });
      
      if (!result) throw new Error("Blob not found");
      
      await downloadFile(result, filepath);
      downloaded++;
    } catch (err) {
      console.error(`  ✗ Failed: ${blob.url} - ${err.message}`);
      failed++;
    }
  }

  console.log(`\n========================================`);
  console.log(`Backup complete!`);
  console.log(`  Downloaded: ${downloaded}`);
  console.log(`  Failed: ${failed}`);
  console.log(`  Location: ${join(process.cwd(), BACKUP_DIR)}`);
  console.log(`========================================`);
}

main().catch((err) => {
  console.error("Backup failed:", err);
  process.exit(1);
});
