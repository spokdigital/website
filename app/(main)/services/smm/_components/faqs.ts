// app/(main)/services/smm/_components/faqs.ts
// Single source of truth: rendered on the page AND output as FAQPage JSON-LD in layout.tsx.
// Answers are plain text (no JSX) so they can go straight into structured data.

export type Faq = { q: string; a: string };

export const smmFaqs: Faq[] = [
  {
    q: "What does a social media marketing agency in Dubai do?",
    a: "A social media marketing agency plans, creates, publishes and optimises content and ads for your brand across platforms like Instagram, TikTok, Snapchat, LinkedIn and Facebook. At Spok Digital that covers strategy, content production, community management, paid social campaigns and monthly reporting, all aimed at turning your social presence into enquiries and sales across Dubai and the UAE.",
  },
  {
    q: "Which social media platforms do you manage?",
    a: "We manage Instagram, TikTok, Snapchat, LinkedIn, Facebook, YouTube and X. We don't recommend being everywhere: after a discovery call we usually focus your budget on the two or three platforms where your UAE audience is most active and most likely to convert.",
  },
  {
    q: "What is included in your social media management packages?",
    a: "Every package includes a social media strategy, a monthly content calendar, platform-specific content (Reels, carousels, stories and static posts), caption and hashtag research, publishing, and a monthly performance report. Depending on your goals we add community management, paid social advertising, influencer and UGC content, and landing page or funnel integration.",
  },
  {
    q: "How much does social media marketing cost in Dubai?",
    a: "Social media marketing in Dubai is usually billed as a monthly retainer. The cost depends on the number of platforms, how many Reels and posts you need each month, whether shoots are required, English and Arabic content, community management hours and your paid ad budget. We share a clear quote after a free strategy call, and our contracts are month-to-month with no lock-in.",
  },
  {
    q: "Do you create Arabic social media content?",
    a: "Yes. We create content in English, Arabic or both. Arabic captions and scripts are written for the UAE and GCC audience rather than machine-translated, so tone, humour and cultural references land properly.",
  },
  {
    q: "Do you also run paid social media ads?",
    a: "Yes. We plan and manage paid campaigns on Meta (Instagram and Facebook), TikTok, Snapchat and LinkedIn, using the same creative system as your organic content. Campaigns are targeted by UAE location, interests, lookalike audiences and retargeting, and optimised weekly for leads, sales or ROAS.",
  },
  {
    q: "How long does it take to see results from social media marketing?",
    a: "Most clients see engagement and reach improve within the first 30 to 60 days. Consistent organic growth in followers and enquiries usually builds over three to six months. When content is paired with paid social ads, leads and sales can start much faster, often within the first few weeks of launch.",
  },
  {
    q: "Do you manage comments, DMs and community engagement?",
    a: "Yes. Community management can be included in your package. We reply to comments and messages in your brand voice, flag sales enquiries to your team, and monitor mentions so no lead or complaint slips through.",
  },
  {
    q: "Do you work with businesses outside Dubai?",
    a: "Yes. We work with brands across the UAE, including Dubai, Abu Dhabi, Sharjah, Ajman and Ras Al Khaimah, and with businesses targeting audiences across the wider GCC.",
  },
  {
    q: "Do your influencer collaborations follow UAE regulations?",
    a: "Yes. When a campaign involves influencers or content creators, we work with creators who hold the advertiser permit required by the UAE Media Council and make sure paid partnerships are clearly disclosed, so your brand stays compliant.",
  },
  {
    q: "How do you measure social media success?",
    a: "We measure what affects revenue: leads, enquiries, website clicks, conversions, cost per lead and return on ad spend, alongside reach and engagement. You get access to live dashboards and a monthly report with clear recommendations for the next month.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No. Our social media management plans are month-to-month by default. Most onboarding is completed and your first content is live within 7 days.",
  },
];
