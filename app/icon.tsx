import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brandImage";

export const size = { width: 256, height: 256 };
export const contentType = "image/png";

/** Browser tab icon (the reference also serves a 256px PNG). */
export default function Icon() {
  return new ImageResponse(<BrandMark size={256} />, size);
}
