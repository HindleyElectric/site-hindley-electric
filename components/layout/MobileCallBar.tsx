import Link from "next/link";
import { siteConfig, smsHref, telHref } from "@/lib/site-config";

// Sticky Call / Text / Quote bar on phones only (hidden from md up).
export default function MobileCallBar() {
  const tel = telHref();
  const sms = smsHref();
  if (!tel) return null;
  const cell =
    "focus-ring flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 font-display text-sm uppercase tracking-wide";
  return (
    <nav
      aria-label="Contact Hindley Electric"
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-bone/15 bg-ground/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <a href={tel} className={`${cell} bg-red text-bone`}>
        Call Nick
        <span className="font-sans text-[10px] normal-case tracking-normal opacity-90">
          {siteConfig.phoneDisplay}
        </span>
      </a>
      {sms && (
        <a href={sms} className={`${cell} border-l border-bone/10 text-bone`}>
          Text
          <span className="font-sans text-[10px] normal-case tracking-normal text-muted">Send a photo</span>
        </a>
      )}
      <Link href="/contact" className={`${cell} border-l border-bone/10 text-bone`}>
        Free Quote
        <span className="font-sans text-[10px] normal-case tracking-normal text-muted">Online form</span>
      </Link>
    </nav>
  );
}
