// Public site URL, used for sitemap, canonical URLs and Open Graph tags.
// Priority:
//   1. NEXT_PUBLIC_SITE_URL       (set this to your custom domain)
//   2. VERCEL_PROJECT_PRODUCTION_URL (Vercel sets this automatically, no setup needed)
//   3. http://localhost:3000      (local development)
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

const name = "Sujon Sheikh";
const jobTitle = "Forward Deployed Engineer";

export const siteConfig = {
    name,
    title: `${name} | ${jobTitle}`,
    description:
        "Portfolio of Sujon Sheikh, a Forward Deployed Engineer from Bangladesh who works directly with clients to turn real problems into production software: product, APIs, data and deployment.",
    url: siteUrl,
    jobTitle,
};
