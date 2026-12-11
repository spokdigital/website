// app/(main)/services/ugc-content-creation/_components/faqs.ts
// Single source of truth: rendered on the page AND output as FAQPage JSON-LD in layout.tsx.
// Answers are plain text (no JSX) so they can go straight into structured data.

export type Faq = { q: string; a: string };

export const ugcFaqs: Faq[] = [
  {
    q: "What is UGC content?",
    a: "UGC (user-generated content) is content such as videos, photos and reviews that looks and feels like it was made by real customers rather than by a brand. A UGC content creation agency like Spok Digital brings this to brands through paid creators, who make authentic, platform-native videos that you can use in ads, on social media, on your website and on product pages.",
  },
  {
    q: "What does a UGC agency in Dubai do?",
    a: "A UGC agency sources and vets creators, writes hooks and scripts, briefs creators on your product, manages filming and revisions, and delivers ad-ready videos in the formats you need. Spok Digital handles the whole process for brands in Dubai and across the UAE, so you get conversion-focused UGC without managing creators yourself.",
  },
  {
    q: "What is the difference between UGC and influencer marketing?",
    a: "Influencer marketing pays a creator to post to their own audience, so you are buying reach. UGC pays a creator to make content for your brand to use on your own channels and in your ads, so you are buying the content. UGC creators don't need a large following, which usually makes UGC more affordable and easier to test at scale.",
  },
  {
    q: "How much do UGC videos cost in the UAE?",
    a: "UGC video pricing depends on the number of videos, video length, the number of hooks and variations, whether the creator needs to film on location or with a product, English or Arabic delivery, and how long and where you want to use the content (organic only or paid ads). We send a clear quote after a free strategy call, and most brands start with a small test batch before scaling.",
  },
  {
    q: "Can I use UGC videos in my paid ads?",
    a: "Yes. Our UGC videos are produced as ad-ready creatives for Meta (Instagram and Facebook), TikTok, Snapchat and YouTube. Usage rights for paid advertising are agreed upfront, and we can also arrange whitelisting or TikTok Spark Ads so ads run from the creator's own handle.",
  },
  {
    q: "Who owns the rights to the UGC content?",
    a: "Usage rights are agreed in writing before production. Depending on your package, rights can cover organic social, paid ads, your website and email, for a fixed period or in perpetuity. Everything is documented so you know exactly where and for how long you can use each video.",
  },
  {
    q: "Do you have Arabic-speaking UGC creators?",
    a: "Yes. We work with English and Arabic-speaking UGC creators across the UAE, including Emirati, Arab, South Asian and Western creators, so your content reflects the real diversity of your customers in Dubai, Abu Dhabi and the wider GCC.",
  },
  {
    q: "How long does it take to receive UGC videos?",
    a: "Most UGC projects are delivered within 7 to 14 days of the product reaching the creator, including one round of revisions. Larger batches or campaigns with multiple creators are scheduled in phases so you can start testing early.",
  },
  {
    q: "Do I need to send products to the creators?",
    a: "For physical products, yes. Creators perform best when they genuinely use the product on camera. We coordinate product delivery to creators within the UAE. For apps, services, real estate and hospitality, creators can film on location or with screen recordings instead.",
  },
  {
    q: "How many UGC videos should I start with?",
    a: "For paid ads we recommend starting with at least three to five videos, each with multiple hooks. That gives you enough variations to test angles, find a winner and then scale the formats that lower your cost per acquisition.",
  },
  {
    q: "Are UGC creators in the UAE required to have a licence?",
    a: "Creators who promote brands for payment on their own social accounts in the UAE must hold the advertiser permit issued by the UAE Media Council. When a campaign involves creators posting on their own channels, we work with permit-holding creators and make sure collaborations are clearly disclosed.",
  },
  {
    q: "Which industries benefit most from UGC?",
    a: "UGC works especially well for e-commerce and D2C brands, beauty and skincare, fashion, food and beverage, health and fitness, apps and tech, real estate and hospitality, wherever buyers want to see a real person use the product before they purchase.",
  },
];
