import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type { LandingDict } from "@/features/marketing/i18n/en/landing";
import { type Locale, localizedHref } from "@/features/marketing/i18n/locale";

// Phrases in the trust copy that become links, so the copy can stay a plain
// string. The wallets link keeps "solana.com/wallets" as visible text so the
// listing reads (and can be checked) even when the page is read as plain text.
const TRUST_LINKS = [
  { label: "Squads", href: "https://squads.so" },
  { label: "solana.com/wallets", href: "https://solana.com/wallets" },
] as const;

// Links the first mention of each phrase in TRUST_LINKS.
function withTrustLinks(text: string) {
  const matches = TRUST_LINKS.map((link) => ({
    ...link,
    index: text.indexOf(link.label),
  }))
    .filter((match) => match.index !== -1)
    .sort((a, b) => a.index - b.index);

  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of matches) {
    if (match.index < cursor) {
      continue;
    }
    parts.push(text.slice(cursor, match.index));
    parts.push(
      <a
        className="underline underline-offset-2 hover:text-black"
        href={match.href}
        key={match.label}
        rel="noopener noreferrer"
        target="_blank"
      >
        {match.label}
      </a>
    );
    cursor = match.index + match.label.length;
  }
  parts.push(text.slice(cursor));
  return parts;
}

export function LandingTrust({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingDict["trust"];
}) {
  return (
    <section
      className="flex w-full justify-center bg-white px-4 py-12 lg:px-6 lg:py-24"
      id="trust"
    >
      <div className="w-full max-w-[528px] lg:max-w-[1560px]">
        <article
          className="relative flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-[#f5f5f5]"
          data-reveal="scale"
        >
          <div className="flex w-full flex-col items-start gap-6 px-6 pb-8 pt-10 lg:gap-8 lg:px-16 lg:py-20 lg:pr-[420px]">
            <h2 className="max-w-[820px] text-[36px] font-semibold leading-none tracking-[-0.02em] text-black lg:text-[56px] lg:tracking-[-1.12px]">
              {copy.title}
            </h2>

            <p className="max-w-[620px] text-[18px] leading-[1.2] tracking-[-0.02em] text-black/60 lg:text-[24px] lg:tracking-[-0.48px]">
              {withTrustLinks(copy.standard)}
            </p>

            <p className="max-w-[620px] text-[18px] leading-[1.2] tracking-[-0.02em] text-black/60 lg:text-[24px] lg:tracking-[-0.48px]">
              {copy.automation}
            </p>

            <div className="flex flex-wrap items-start gap-2">
              <Link
                className="inline-flex h-[52px] items-center justify-center rounded-full bg-black px-5 text-center text-[20px] font-medium leading-6 text-white transition duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#171717] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black active:translate-y-0"
                href={localizedHref(locale, "/trust")}
              >
                {copy.securedCta}
              </Link>
              <Link
                className="inline-flex h-[52px] items-center justify-center rounded-full bg-black/[0.04] px-5 text-center text-[20px] font-normal leading-6 text-black transition duration-150 ease-out hover:-translate-y-0.5 hover:bg-black/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black active:translate-y-0"
                href={localizedHref(locale, "/risks")}
              >
                {copy.risksCta}
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none flex justify-center pb-10 lg:absolute lg:bottom-12 lg:right-16 lg:p-0"
          >
            <Image
              alt=""
              className="h-[140px] w-[140px] lg:h-[280px] lg:w-[280px]"
              height={288}
              src="/Shield.svg"
              width={288}
            />
          </div>
        </article>
      </div>
    </section>
  );
}
