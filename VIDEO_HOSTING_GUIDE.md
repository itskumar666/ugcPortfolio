# Where to Upload Your 8 Videos (Clean Look + Instant Play)

Never embed YouTube, Instagram, or Google Drive links if you want a **clean look** and **instant playback** — those add logos, ads, buffering, and clutter.

## Best 3 Options

1. **Cloudflare R2 (Recommended — Free & Cleanest)**
   - Upload your 8 `.mp4` files and 8 `.jpg` covers into a public bucket (add a custom subdomain like `videos.yourdomain.com` or use the free `r2.dev` URL).
   - **Why:** Zero egress fees, zero player branding, HTTP `206` byte-range streaming so videos play from byte 1.
   - Free tier includes 10 GB storage — easily holds dozens of 720p UGC reels.

2. **Bunny Stream (~$1/mo minimum — Easiest Video Dashboard)**
   - Drag and drop your 8 videos into a Bunny Stream library.
   - Auto-encodes adaptive `.m3u8` + `.mp4` + cover thumbnails and serves them over a fast global CDN (`vz-xxxx.b-cdn.net`).

3. **Cloudflare Stream ($1/1,000 mins stored + delivered)**
   - Similar auto-encoding to Bunny Stream if you already host your domain on Cloudflare.

## Encode Command for Instant Start (`720p`, vertical `9:16`)

Always include **`-movflags +faststart`**:

```bash
ffmpeg -i input.mov \
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280" \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -c:a aac -b:a 128k \
  -movflags +faststart \
  reel-01.mp4

ffmpeg -i input.mov -ss 0.5 -vframes 1 \
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280" \
  -q:v 4 \
  cover-01.jpg
```

Paste the resulting URLs into `site-config.js` (and set `videoCdnOrigin` to your bucket/CDN origin).

## Gmail Contact Form Activation

The form in `index.html` posts directly to `https://formsubmit.co/ajax/ashutosh666be@gmail.com` (`site-config.js`).
1. Deploy your site online (Cloudflare Pages, Vercel, Netlify, etc.).
2. Send yourself one test brief from the live URL.
3. Click **Activate Form** in the one-time email FormSubmit sends to `ashutosh666be@gmail.com` — every future brief lands straight in your Gmail inbox.
