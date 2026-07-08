---
name: Content sources
description: Where the portfolio content and imagery come from
type: reference
---
- Hero/About/Stats/CTA/Contact copy → site_settings table (keys: hero, about, stats, cta, contact, seo, process_intro, skills_intro, experience_intro)
- Skills/Experience/Education/Certifications/About highlights → dedicated CMS tables added 2026-04-27
- Portrait + testimonial avatars: downloaded from tinashe.co.zw and now stored in Vercel Blob when present in CMS data
- Project cover images: AI-generated; image assets are served from Vercel Blob through `/api/blob/*` when migrated
- Real client testimonials (Ethel Tundu, Tatenda Masaka, Rinos Mautsa, Hazel Garanowako) preserved verbatim
