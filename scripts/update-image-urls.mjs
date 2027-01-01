#!/usr/bin/env node
/**
 * Update database image URLs from private blob proxy to public blob URLs
 * Run: node scripts/update-image-urls.mjs
 */

import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { siteSettings, projects, teamMembers, testimonials, trustedBrands, skills } from "../src/db/schema.ts";
import { sql } from "drizzle-orm";
import dotenv from "dotenv";

dotenv.config();

const URL_MAPPING_FILE = "./blob-backup/url-mapping.json";

async function main() {
  // Load URL mapping
  const { readFileSync } = await import("fs");
  const urlMapping = JSON.parse(readFileSync(URL_MAPPING_FILE, "utf-8"));

  console.log("Updating database image URLs...\n");

  // Connect to database
  const client = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
  const db = drizzle(client);

  let updated = 0;

  // Update site_settings (JSON fields that may contain image URLs)
  console.log("Checking site_settings...");
  const settings = await db.select().from(siteSettings);
  
  for (const setting of settings) {
    if (!setting.value) continue;
    
    const valueStr = setting.value;
    let newValue = valueStr;
    let changed = false;

    // Replace all old URLs with new URLs
    for (const [oldUrl, newUrl] of Object.entries(urlMapping)) {
      if (valueStr.includes(oldUrl)) {
        newValue = newValue.replaceAll(oldUrl, newUrl);
        changed = true;
      }
    }

    // Also replace old blob storage domain URLs
    if (valueStr.includes("w6wiw0cdvrmalban.public.blob.vercel-storage.com") || 
        valueStr.includes("w6wiw0cdvrmalban.private.blob.vercel-storage.com")) {
      // Replace old domain with new domain
      newValue = newValue.replace(
        /w6wiw0cdvrmalban\.(public|private)\.blob\.vercel-storage\.com/g,
        "v8lk9kznk4k0lbo2.public.blob.vercel-storage.com"
      );
      changed = true;
    }

    if (changed) {
      await db.update(siteSettings)
        .set({ value: newValue })
        .where(sql`${siteSettings.key} = ${setting.key}`);
      console.log(`  ✓ Updated setting: ${setting.key}`);
      updated++;
    }
  }

  // Update projects cover_image
  console.log("\nChecking projects...");
  const allProjects = await db.select().from(projects);
  
  for (const project of allProjects) {
    if (!project.coverImage) continue;
    
    let newUrl = project.coverImage;
    let changed = false;

    // Check direct mapping
    if (urlMapping[project.coverImage]) {
      newUrl = urlMapping[project.coverImage];
      changed = true;
    }

    // Replace old domain
    if (project.coverImage.includes("w6wiw0cdvrmalban")) {
      newUrl = newUrl.replace(
        /w6wiw0cdvrmalban\.(public|private)\.blob\.vercel-storage\.com/g,
        "v8lk9kznk4k0lbo2.public.blob.vercel-storage.com"
      );
      changed = true;
    }

    // Replace /api/blob/ proxy URLs with direct public URLs
    if (project.coverImage.startsWith("/api/blob/")) {
      const pathname = decodeURIComponent(project.coverImage.replace("/api/blob/", ""));
      if (urlMapping[pathname]) {
        newUrl = urlMapping[pathname];
        changed = true;
      }
    }

    if (changed) {
      await db.update(projects)
        .set({ coverImage: newUrl })
        .where(sql`${projects.id} = ${project.id}`);
      console.log(`  ✓ Updated project: ${project.slug || project.id}`);
      updated++;
    }
  }

  // Update team_members avatar_url
  console.log("\nChecking team_members...");
  const members = await db.select().from(teamMembers);
  
  for (const member of members) {
    if (!member.avatarUrl) continue;
    
    let newUrl = member.avatarUrl;
    let changed = false;

    if (urlMapping[member.avatarUrl]) {
      newUrl = urlMapping[member.avatarUrl];
      changed = true;
    }

    if (member.avatarUrl.includes("w6wiw0cdvrmalban")) {
      newUrl = newUrl.replace(
        /w6wiw0cdvrmalban\.(public|private)\.blob\.vercel-storage\.com/g,
        "v8lk9kznk4k0lbo2.public.blob.vercel-storage.com"
      );
      changed = true;
    }

    if (member.avatarUrl.startsWith("/api/blob/")) {
      const pathname = decodeURIComponent(member.avatarUrl.replace("/api/blob/", ""));
      if (urlMapping[pathname]) {
        newUrl = urlMapping[pathname];
        changed = true;
      }
    }

    if (changed) {
      await db.update(teamMembers)
        .set({ avatarUrl: newUrl })
        .where(sql`${teamMembers.id} = ${member.id}`);
      console.log(`  ✓ Updated team member: ${member.name}`);
      updated++;
    }
  }

  // Update testimonials avatar_url
  console.log("\nChecking testimonials...");
  const allTestimonials = await db.select().from(testimonials);
  
  for (const testimonial of allTestimonials) {
    if (!testimonial.avatarUrl) continue;
    
    let newUrl = testimonial.avatarUrl;
    let changed = false;

    if (urlMapping[testimonial.avatarUrl]) {
      newUrl = urlMapping[testimonial.avatarUrl];
      changed = true;
    }

    if (testimonial.avatarUrl.includes("w6wiw0cdvrmalban")) {
      newUrl = newUrl.replace(
        /w6wiw0cdvrmalban\.(public|private)\.blob\.vercel-storage\.com/g,
        "v8lk9kznk4k0lbo2.public.blob.vercel-storage.com"
      );
      changed = true;
    }

    if (testimonial.avatarUrl.startsWith("/api/blob/")) {
      const pathname = decodeURIComponent(testimonial.avatarUrl.replace("/api/blob/", ""));
      if (urlMapping[pathname]) {
        newUrl = urlMapping[pathname];
        changed = true;
      }
    }

    if (changed) {
      await db.update(testimonials)
        .set({ avatarUrl: newUrl })
        .where(sql`${testimonials.id} = ${testimonial.id}`);
      console.log(`  ✓ Updated testimonial: ${testimonial.author}`);
      updated++;
    }
  }

  // Update trusted_brands logo_url
  console.log("\nChecking trusted_brands...");
  const brands = await db.select().from(trustedBrands);
  
  for (const brand of brands) {
    if (!brand.logoUrl) continue;
    
    let newUrl = brand.logoUrl;
    let changed = false;

    if (urlMapping[brand.logoUrl]) {
      newUrl = urlMapping[brand.logoUrl];
      changed = true;
    }

    if (brand.logoUrl.includes("w6wiw0cdvrmalban")) {
      newUrl = newUrl.replace(
        /w6wiw0cdvrmalban\.(public|private)\.blob\.vercel-storage\.com/g,
        "v8lk9kznk4k0lbo2.public.blob.vercel-storage.com"
      );
      changed = true;
    }

    if (brand.logoUrl.startsWith("/api/blob/")) {
      const pathname = decodeURIComponent(brand.logoUrl.replace("/api/blob/", ""));
      if (urlMapping[pathname]) {
        newUrl = urlMapping[pathname];
        changed = true;
      }
    }

    if (changed) {
      await db.update(trustedBrands)
        .set({ logoUrl: newUrl })
        .where(sql`${trustedBrands.id} = ${brand.id}`);
      console.log(`  ✓ Updated brand: ${brand.name}`);
      updated++;
    }
  }

  // Update skills icon_url
  console.log("\nChecking skills...");
  const allSkills = await db.select().from(skills);
  
  for (const skill of allSkills) {
    if (!skill.iconUrl) continue;
    
    let newUrl = skill.iconUrl;
    let changed = false;

    if (urlMapping[skill.iconUrl]) {
      newUrl = urlMapping[skill.iconUrl];
      changed = true;
    }

    if (skill.iconUrl.includes("w6wiw0cdvrmalban")) {
      newUrl = newUrl.replace(
        /w6wiw0cdvrmalban\.(public|private)\.blob\.vercel-storage\.com/g,
        "v8lk9kznk4k0lbo2.public.blob.vercel-storage.com"
      );
      changed = true;
    }

    if (skill.iconUrl.startsWith("/api/blob/")) {
      const pathname = decodeURIComponent(skill.iconUrl.replace("/api/blob/", ""));
      if (urlMapping[pathname]) {
        newUrl = urlMapping[pathname];
        changed = true;
      }
    }

    if (changed) {
      await db.update(skills)
        .set({ iconUrl: newUrl })
        .where(sql`${skills.id} = ${skill.id}`);
      console.log(`  ✓ Updated skill: ${skill.name}`);
      updated++;
    }
  }

  console.log(`\n========================================`);
  console.log(`Database update complete!`);
  console.log(`  Total records updated: ${updated}`);
  console.log(`========================================`);
}

main().catch((err) => {
  console.error("Update failed:", err);
  process.exit(1);
});
