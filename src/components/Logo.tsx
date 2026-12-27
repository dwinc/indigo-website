import Image from "next/image";

/** `mascot` picks the artwork: "dark" has no pale rim (headers, dark backgrounds), "light" is the rimmed version. */
export function Logo({ tone = "dark", mascot = "dark" }: { tone?: "dark" | "light"; mascot?: "dark" | "light" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image src={mascot === "dark" ? "/mascot/indigo-dark.webp" : "/mascot/indigo.webp"} alt="" width={36} height={36} className="h-9 w-9" />
      <span
        className={`font-display text-[1.6rem] leading-none font-extrabold tracking-tight transition-colors duration-300 ${tone === "light" ? "text-white" : "text-ink"}`}
      >
        INDIGO
      </span>
    </span>
  );
}
