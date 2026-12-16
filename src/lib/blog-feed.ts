import type { BlogPost } from "./blog";

const origin = "https://lsfencingandmetalwork.com";
const escapeXml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function blogFeed(posts: BlogPost[]) {
  const items = posts.slice(0, 30).map((post) => {
    const link = origin + "/blog/" + encodeURIComponent(post.slug);
    const date = new Date(post.date).toUTCString();
    return `<item>
<title>${escapeXml(post.title)}</title><link>${link}</link><guid>${link}</guid>
<description>${escapeXml(post.description)}</description>
<pubDate>${date}</pubDate></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>LS Fencing &amp; Metal Work</title><link>${origin}/blog</link>
<description>Fencing and gate projects in the Fraser Valley and Lower Mainland.</description>
<language>en-CA</language><atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel></rss>`;
}
