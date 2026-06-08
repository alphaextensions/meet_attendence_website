import { ImageResponse } from "next/og";
import { OgImage, ogSize, ogContentType } from "./lib/og-image";

export const alt = "Trackr — free Google Meet attendance tracker";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpengraphImage() {
  return new ImageResponse(<OgImage />, { ...size });
}
