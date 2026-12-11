import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/lib/og-card";

export const alt = "Buzzly Media — We don’t rent attention. We build it.";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <OgCard eyebrow="A business media company" title="We don’t rent attention." accentLine="We build it." />,
    size,
  );
}
