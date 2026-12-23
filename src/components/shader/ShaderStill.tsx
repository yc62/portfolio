import Image from "next/image";
import still from "./obsidian-still.webp";

/** Served as is: recompressing gradients this dark leaves visible blocks. */
export function ShaderStill() {
  return <Image src={still} alt="" fill preload unoptimized className="object-cover object-right" />;
}
