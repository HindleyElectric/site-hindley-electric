import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

// Nick's real headshot once siteConfig.ownerPhoto is set. Until then, a branded card
// (logo, name, license) instead of a visible "[Confirm — owner headshot]" placeholder.
export default function OwnerPhoto({ aspect, tone }: { aspect: string; tone: "surface" | "ground" }) {
  const bg = tone === "surface" ? "bg-surface" : "bg-ground";
  if (siteConfig.ownerPhoto) {
    return (
      <div className={`relative ${aspect} overflow-hidden border border-bone/10 ${bg}`}>
        <Image
          src={siteConfig.ownerPhoto}
          alt={`${siteConfig.ownerName}, owner of ${siteConfig.businessName}`}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div className={`flex ${aspect} flex-col items-center justify-center gap-6 border border-bone/10 ${bg} p-8`}>
      <Image
        src="/brand/logo.png"
        alt={`${siteConfig.businessName} logo`}
        width={220}
        height={201}
        className="h-auto w-1/2 max-w-[220px]"
      />
      <div className="text-center">
        <p className="font-display text-xl uppercase tracking-wide text-bone">{siteConfig.ownerName}</p>
        <p className="mt-1 font-display text-xs uppercase tracking-[0.3em] text-muted">
          Owner · Licensed Electrician · {siteConfig.homeCity}
        </p>
      </div>
    </div>
  );
}
