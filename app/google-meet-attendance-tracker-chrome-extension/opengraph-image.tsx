import { ImageResponse } from "next/og";
import { PostOgImage, ogSize, ogContentType } from "../lib/post-og";
import { landingPages } from "../lib/content";

const meta = landingPages.find((p) => p.path === "/google-meet-attendance-tracker-chrome-extension")!;

export const alt = meta.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return new ImageResponse(
    <PostOgImage kicker={meta.label} title={meta.title} accent="lemon" />,
    { ...size }
  );
}
