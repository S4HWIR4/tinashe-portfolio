#!/usr/bin/env node
/**
 * Migrate images from backup to new public Vercel Blob storage
 * Run: node scripts/migrate-to-public-blob.mjs
 * 
 * Requires BLOB_READ_WRITE_TOKEN (new public blob) in .env
 */

import { put } from "@vercel/blob";
import { readdirSync, readFileSync, statSync } from "fs";
import { join, relative } from "path";
import dotenv from "dotenv";

dotenv.config();

const BACKUP_DIR = "./blob-backup";
const PUBLIC_URL_FILE = "./blob-backup/url-mapping.json";

async function getAllFiles(dir, baseDir = dir) {
  const files = [];
  
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    
    if (stat.isDirectory()) {
      files.push(...await getAllFiles(fullPath, baseDir));
    } else {
      files.push(fullPath);
    }
  }
  
  return files;
}

async function main() {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    console.error("Error: BLOB_READ_WRITE_TOKEN not found in environment");
    process.exit(1);
  }

  console.log("Migrating images to new public blob storage...\n");

  // Get all files from backup
  const files = await getAllFiles(BACKUP_DIR);
  console.log(`Found ${files.length} files to migrate\n`);

  if (files.length === 0) {
    console.log("No files to migrate.");
    return;
  }

  const urlMapping = {};
  let uploaded = 0;
  let failed = 0;

  for (const file of files) {
    try {
      // Get relative path from backup dir
      const relativePath = relative(BACKUP_DIR, file);
      const pathname = relativePath.replace(/\\/g, "/"); // Normalize path separators
      
      console.log(`Uploading: ${pathname}`);
      
      // Read file content
      const content = readFileSync(file);
      const blob = new Blob([content]);
      
      // Determine content type from extension
      const ext = file.split(".").pop()?.toLowerCase() || "bin";
      const contentTypes = {
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        gif: "image/gif",
        webp: "image/webp",
        svg: "image/svg+xml",
      };
      const contentType = contentTypes[ext] || "application/octet-stream";
      
      // Upload to public blob
      const result = await put(pathname, blob, {
        access: "public",
        token,
        contentType,
        addRandomSuffix: false,
      });
      
      // Store mapping: old proxy URL -> new public URL
      const oldProxyUrl = `/api/blob/${encodeURIComponent(pathname)}`;
      urlMapping[oldProxyUrl] = result.url;
      urlMapping[pathname] = result.url;
      
      console.log(`  ✓ ${result.url}`);
      uploaded++;
    } catch (err) {
      console.error(`  ✗ Failed: ${file} - ${err.message}`);
      failed++;
    }
  }

  console.log(`\n========================================`);
  console.log(`Migration complete!`);
  console.log(`  Uploaded: ${uploaded}`);
  console.log(`  Failed: ${failed}`);
  console.log(`========================================`);

  // Save URL mapping for database update
  const { writeFileSync } = await import("fs");
  writeFileSync(PUBLIC_URL_FILE, JSON.stringify(urlMapping, null, 2));
  console.log(`\nURL mapping saved to: ${PUBLIC_URL_FILE}`);
  console.log("Run the database update script to update all image URLs in the database.");
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
