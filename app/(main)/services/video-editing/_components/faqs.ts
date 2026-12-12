// app/(main)/services/video-editing/_components/faqs.ts
// Single source of truth: rendered on the page AND output as FAQPage JSON-LD in layout.tsx.
// Answers are plain text (no JSX) so they can go straight into structured data.

export type Faq = { q: string; a: string };

export const videoFaqs: Faq[] = [
  {
    q: "What video editing services do you offer in Dubai?",
    a: "Spok Digital edits short-form social videos (Reels, TikToks and YouTube Shorts), video ads, brand and corporate films, event highlights, podcast and YouTube videos, and product videos. Every project can include subtitles, motion graphics, colour grading, sound clean-up and versions in different aspect ratios.",
  },
  {
    q: "How much does video editing cost in Dubai?",
    a: "Video editing cost depends on video length, the amount of raw footage, the number of videos and variations, motion graphics, subtitles in English or Arabic, colour grading and turnaround time. Short-form social edits cost much less than long-form or heavily animated videos. We share a clear quote once we understand your footage and brief, and monthly packages are available for brands that need regular content.",
  },
  {
    q: "How long does video editing take?",
    a: "Most short-form edits are delivered within a few working days of receiving the footage and brief. Longer videos, heavy motion graphics or large batches are scheduled at booking, and rush delivery is available on request.",
  },
  {
    q: "Can you edit videos shot on a phone?",
    a: "Yes. Most social content is filmed on phones. We cut, stabilise, colour-correct, clean up audio, add captions and turn phone footage into polished Reels and ads. If the audio or focus is too poor to fix, we tell you before we start.",
  },
  {
    q: "Do you add Arabic and English subtitles?",
    a: "Yes. We add English, Arabic or bilingual subtitles and on-screen text, styled to match your brand. Most social videos are watched without sound, so captions are one of the easiest ways to improve retention.",
  },
  {
    q: "How many revisions are included?",
    a: "Every project includes revision rounds so you can review the first cut and request changes. The exact number is agreed upfront in your quote, and most projects are approved within one or two rounds.",
  },
  {
    q: "How do I send my footage?",
    a: "You can share footage through Google Drive, Dropbox, WeTransfer or a similar link. For large shoots in Dubai we can arrange a hard drive pickup. You then review the edit through a private link and leave comments.",
  },
  {
    q: "What video editing software do you use?",
    a: "We edit in industry-standard tools including Adobe Premiere Pro, After Effects for motion graphics, and DaVinci Resolve for colour grading, alongside CapCut for fast social formats.",
  },
  {
    q: "Can you edit one video into multiple formats?",
    a: "Yes. We repurpose one edit into vertical 9:16 for Reels, TikTok and Shorts, square 1:1 and portrait 4:5 for feeds, and horizontal 16:9 for YouTube and websites, so a single shoot powers every platform.",
  },
  {
    q: "Do you also offer video shooting or production?",
    a: "Our core service is editing, but we can help plan and script your videos and connect you with UGC creators for new footage. For creator-led content, see our UGC content creation service.",
  },
  {
    q: "Do you offer monthly video editing packages?",
    a: "Yes. Brands, creators and agencies that need regular content can book a monthly video editing package with a set number of videos, a fixed turnaround and a dedicated editor who learns your style.",
  },
  {
    q: "Will I own the final videos?",
    a: "Yes. You own the final exported videos. We use licensed music and fonts, and project files can be shared on request.",
  },
];
