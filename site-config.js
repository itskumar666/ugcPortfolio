/**
 * Ashutosh Kumar — UGC Portfolio Configuration
 *
 * When you share your real video links, swap each item's `coverUrl` and
 * `videoUrl` below (direct .mp4 or .m3u8 from Cloudflare R2 / Bunny Stream).
 */

window.PORTFOLIO_CONFIG = {
  // Cloudflare R2 public bucket origin (auto-preconnects for instant playback)
  videoCdnOrigin: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev",
  preloadCount: 3,

  profile: {
    name: "Ashutosh Kumar",
    degree: "B.Tech, Lovely Professional University, 2024",
    company: "Hedron.nyc",
    heroShortHtml:
      'Sharp face-cam UGC &amp; demos for <span class="crayon c-lilac-bg">apps, education, sales, psychology</span> &amp; <span class="cray-ul u-coral">daily-use brands.</span>',
    introHtml:
      'I\'m Ashutosh — a <span class="crayon c-amber-bg">former software engineer</span> who built <span class="cray-ul u-mint">financial systems &amp; DeFi</span>, with 200+ short-form videos made. I create face-cam + screen-record UGC for <span class="crayon c-lilac-bg">tech apps, educational, sales &amp; psychology</span> videos — plus <span class="cray-ul u-coral">supplements, health &amp; daily-use products.</span>',
    pitchHtml:
      '<span class="crayon c-lime-bg">100+ viral formats</span> for UGC and marketing to help global brands turn viewers into customers — built for <span class="cray-ul u-coral">Instagram Reels and YouTube Shorts</span>.',
    expertise: [
      "tech apps & demos",
      "educational videos",
      "sales & psychology",
      "supplement & health UGC",
      "daily-use products",
      "face-cam + screen-record",
      "hooks & viral formats",
    ],
  },

  // Real numbers only from brief
  numbers: [
    { value: 200, suffix: "+", label: "short-form videos made", color: "var(--cobalt)", stroke: "#2B5CFF" },
    { value: 100, suffix: "+", label: "viral UGC & marketing formats", color: "var(--coral)", stroke: "#FF5A4E" },
    { value: 70, suffix: "+", label: "hours coding & live-streaming", color: "var(--mint)", stroke: "#1BC47D" },
    { value: 8, suffix: "", label: "live reels ready to play", color: "var(--violet)", stroke: "#7C5CFF" },
  ],

  tickerItems: [
    { text: "TECH APPS" },
    { text: "educational videos", italic: true },
    { text: "SALES & PSYCHOLOGY" },
    { text: "supplements & health", italic: true },
    { text: "DAILY-USE PRODUCTS" },
    { text: "Reels & Shorts", italic: true },
  ],

  // Bordered "Featured work" brand box (honestly notes spec/mock concepts)
  featuredBrands: [
    { name: "Bluehost", accent: "#2B5CFF", tag: "SPEC" },
    { name: "AppBlock", accent: "#7C5CFF", tag: "MOCK" },
    { name: "Perplexity", accent: "#1BC47D", tag: "SPEC" },
    { name: "ElevenLabs", accent: "#FF5A4E", tag: "SPEC" },
    { name: "Cluely", accent: "#00B8D9", tag: "SPEC" },
    { name: "Postcard", accent: "#FF7A2F", tag: "SPEC" },
    { name: "Parakeet.ai", accent: "#00B8D9", tag: "SPEC" },
    { name: "BrightStash", accent: "#FFD23F", tag: "SPEC" },
    { name: "NearBlend", accent: "#1BC47D", tag: "SPEC" },
    { name: "UGC Net", accent: "#7C5CFF", tag: "SPEC" },
  ],
  featuredDisclaimer:
    "Includes spec and mock concepts created independently to demonstrate format and storytelling — not official paid partnerships.",

  // Live Cloudflare R2 videos.
  // Top row: Bluehost, Bluehost — Cut 2, AppBlock, Perplexity (no "BEST" tags).
  // Additional videos (Intro + Cluely + more uploads) sit below in "More reels".
  videos: [
    {
      id: "v-bluehost",
      title: "Bluehost",
      subtitle: "Tech & AI walkthrough",
      badge: "SPEC",
      filter: "spec",
      topRow: true,
      accent: "#2B5CFF",
      shadow: "#C7F938",
      coverUrl: "assets/videos/cover-bluehost.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/Bluehost.MP4",
      isSpec: true,
    },
    {
      id: "v-bluehost-mock2",
      title: "Bluehost — Cut 2",
      subtitle: "AI echo-trap breakdown",
      badge: "MOCK",
      filter: "spec",
      topRow: true,
      accent: "#FF5A4E",
      shadow: "#FFD23F",
      coverUrl: "assets/videos/cover-bluehostmock2.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/BluehostMock2.MP4",
      isSpec: true,
    },
    {
      id: "v-appblock",
      title: "AppBlock",
      subtitle: "Mock short-form ad",
      badge: "MOCK",
      filter: "spec",
      topRow: true,
      accent: "#7C5CFF",
      shadow: "#FF5A4E",
      coverUrl: "assets/videos/cover-appblock.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/Appblock.MP4",
      isSpec: true,
    },
    {
      id: "v-perplexity",
      title: "Perplexity",
      subtitle: "App demo + face-cam",
      badge: "SPEC",
      filter: "spec",
      topRow: true,
      accent: "#1BC47D",
      shadow: "#2B5CFF",
      coverUrl: "assets/videos/cover-perplexity.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/perplexityy.MP4",
      isSpec: true,
    },
    {
      id: "v-intro",
      title: "Quick Intro",
      subtitle: "Ashutosh Kumar",
      badge: "INTRO",
      filter: "intro",
      topRow: false,
      accent: "#C7F938",
      shadow: "#2B5CFF",
      coverUrl: "assets/videos/cover-intro.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/B23D9A2C-C4F1-4FFB-8451-88E157356FF1.mp4",
      isSpec: false,
    },
    {
      id: "v-elevenlabs",
      title: "ElevenLabs",
      subtitle: "AI voice ad concept",
      badge: "SPEC",
      filter: "spec",
      topRow: false,
      accent: "#FF5A4E",
      shadow: "#C7F938",
      coverUrl: "assets/videos/cover-elevenlabs.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/ElevanLabsAdUGC.mov",
      isSpec: true,
    },
    {
      id: "v-cluely-sales",
      title: "Cluely — Sales",
      subtitle: "Sales-angle short-form cut",
      badge: "SPEC",
      filter: "spec",
      topRow: false,
      accent: "#FF5A4E",
      shadow: "#FFD23F",
      coverUrl: "assets/videos/cover-cluelysales.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/cluelysales.mp4",
      isSpec: true,
    },
    {
      id: "v-cluely",
      title: "Cluely",
      subtitle: "Face-cam + screen record",
      badge: "SPEC",
      filter: "spec",
      topRow: false,
      accent: "#00B8D9",
      shadow: "#7C5CFF",
      coverUrl: "assets/videos/cover-cluely.jpg",
      videoUrl: "https://pub-82968ea477c447fa825b8e319e38b7f2.r2.dev/cluely.mp4",
      isSpec: true,
    },
  ],

  // Small, low-key proof pills (zero location mention)
  proof: [
    {
      label: "2nd place · Hedera Origin global hackathon (19:25)",
      url: "https://youtube.com/watch?v=9HB5OQm8jgA&t=1165s",
      dot: "#2B5CFF",
    },
    {
      label: "70+ hours live-streaming · financial system & websites",
      url: null,
      dot: "#1BC47D",
    },
    {
      label: "YouTube · @Felinophile666",
      url: "https://youtube.com/@Felinophile666",
      dot: "#FF5A4E",
    },
    {
      label: "Co-founder · Hedron.nyc (AI DeFi on Hedera)",
      url: null,
      dot: "#7C5CFF",
    },
    {
      label: "B.Tech, LPU 2024",
      url: null,
      dot: "#FFD23F",
    },
  ],

  pricing: [
    {
      id: "canvas",
      name: "Canvas UGC",
      price: "$600",
      unit: "for 10 videos",
      desc: "Batch short-form UGC for tech apps, education, sales, psychology, supplements, health, or daily-use products.",
      features: [
        "10 vertical 9:16 videos (720p/1080p)",
        "Face-cam + screen-record style",
        "Medium-level editing & clean pacing",
        "Instagram Reels & YouTube Shorts",
      ],
      theme: "lime",
    },
    {
      id: "elite",
      name: "Elite Ad",
      price: "$500",
      unit: "for 1 video",
      desc: "High-polish hero ad built with heavy graphics, motion callouts, and background music.",
      features: [
        "1 flagship vertical 9:16 ad",
        "Heavy custom graphics & overlays",
        "Background music & tight sound design",
        "Built for launches & paid social",
      ],
      theme: "cobalt",
      featured: true,
    },
    {
      id: "retainer",
      name: "Monthly Retainer",
      price: "Custom",
      unit: "monthly partnership",
      desc: "Steady monthly volume of fresh scripts, viral formats, and edited Reels & Shorts.",
      features: [
        "Dedicated monthly video pipeline",
        "Ongoing format & hook iteration",
        "Fast global async turnaround",
        "Mix of Canvas UGC & Elite ads",
      ],
      theme: "white",
    },
  ],

  contact: {
    instagramHandle: "@ugc_by_ashutosh",
    instagramUrl: "https://instagram.com/ugc_by_ashutosh",
    email: "ashutosh666be@gmail.com",
    // Sends straight to ashutosh666be@gmail.com via FormSubmit.
    // Activate once via the confirmation email after deploying live.
    formEndpoint: "https://formsubmit.co/ajax/ashutosh666be@gmail.com",
  },
};
