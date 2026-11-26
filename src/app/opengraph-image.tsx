/** Default social image for every page without its own. */
import { ogImage, ogSize } from "@/components/og";

export const alt = "QOS — We build the apps your business runs on.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("We build the apps your business runs on.", "QOS Management Inc.");
}
