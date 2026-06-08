import { ImageResponse } from "next/og";
import { PostOgImage, ogSize, ogContentType } from "../../lib/post-og";
import { blogPosts } from "../../lib/content";

const meta = blogPosts.find((p) => p.path === "/blog/proof-of-attendance-online-recovery-group-sessions")!;

export const alt = meta.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return new ImageResponse(
    <PostOgImage kicker="Guide" title={meta.heading} accent={meta.accent} />,
    { ...size }
  );
}
