// app/(main)/services/influencer-marketing/_components/faqs.ts
// Single source of truth: rendered on the page AND output as FAQPage JSON-LD in layout.tsx.
// Answers are plain text (no JSX) so they can go straight into structured data.

export type Faq = { q: string; a: string };

export const influencerFaqs: Faq[] = [
  {
    q: "What does an influencer marketing agency in Dubai do?",
    a: "An influencer marketing agency finds and vets the right creators for your brand, plans the campaign strategy, negotiates rates and contracts, writes creator briefs, approves content, manages publishing and reports on results. Spok Digital runs this end to end for brands across Dubai, the UAE and the GCC, so you get measurable results without managing creators yourself.",
  },
  {
    q: "How much does influencer marketing cost in Dubai?",
    a: "The cost of influencer marketing in Dubai depends on the number and tier of creators, the platforms and content formats, campaign length, content usage rights for ads, and whether you need events or product seeding. Micro-influencer campaigns are far more affordable than celebrity partnerships. We build a campaign around your budget and share a clear breakdown after a free strategy call.",
  },
  {
    q: "Do influencers in the UAE need a licence?",
    a: "Yes. Influencers and content creators who promote products or services for payment in the UAE must hold an advertiser permit issued by the UAE Media Council. We only work with creators who hold the required permit and make sure every paid collaboration is clearly disclosed, keeping your brand compliant.",
  },
  {
    q: "What is the difference between nano, micro, macro and mega influencers?",
    a: "Nano influencers usually have around 1,000 to 10,000 followers, micro influencers around 10,000 to 100,000, macro influencers around 100,000 to 1 million, and mega influencers or celebrities over 1 million. Smaller creators often have higher engagement and trust, while larger creators deliver mass awareness. Most effective campaigns use a mix.",
  },
  {
    q: "Are micro influencers better than big influencers?",
    a: "It depends on your goal. Micro influencers are often more cost-effective for engagement, trust and conversions because their audiences are niche and loyal. Macro and celebrity influencers are better for fast, large-scale awareness and product launches. We recommend the right mix based on your objective and budget.",
  },
  {
    q: "Which platforms do you run influencer campaigns on?",
    a: "We run influencer campaigns on Instagram, TikTok, Snapchat, YouTube and LinkedIn. Platform choice depends on where your target audience in the UAE spends time and the type of content that suits your product.",
  },
  {
    q: "How do you choose the right influencers for my brand?",
    a: "We look beyond follower count. We check audience location, age and gender, engagement quality, content style, brand fit and past collaborations, and we screen for fake followers and inauthentic engagement before recommending any creator.",
  },
  {
    q: "How do you measure influencer marketing ROI?",
    a: "We track reach, impressions, engagement rate, clicks, discount code and affiliate link usage, leads, sales and cost per result. You get a clear report after each campaign showing what each creator delivered and what to scale next.",
  },
  {
    q: "How long does it take to launch an influencer campaign?",
    a: "Most influencer campaigns launch within two to four weeks of approval, covering creator shortlisting, contracts, product delivery, briefing, content approval and publishing. Urgent product launches can be planned on shorter timelines.",
  },
  {
    q: "Can you run influencer campaigns across the GCC?",
    a: "Yes. We run campaigns in the UAE and can extend them to Saudi Arabia and other GCC markets, with Arabic and English-speaking creators selected for each audience.",
  },
  {
    q: "Can I use influencer content in my ads?",
    a: "Yes, when usage rights are agreed in the contract. We negotiate rights for paid ads, whitelisting and Spark Ads upfront so you can turn top-performing influencer content into ads that run from the creator's handle or your own.",
  },
  {
    q: "What is the difference between influencer marketing and UGC?",
    a: "Influencer marketing pays creators to post to their own audience, so you gain reach and credibility. UGC pays creators to make content for your brand to use on your own channels and in ads, so you gain content. Many brands combine both for the best results.",
  },
];
