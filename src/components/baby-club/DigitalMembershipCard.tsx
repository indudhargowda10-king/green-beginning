"use client";

import { useState } from "react";
import { Check, Copy, ShieldCheck, Sparkles } from "lucide-react";
import type { ClubMemberProfile, ClubTier } from "@/lib/baby-club";
import { NappeeLogo } from "@/components/NappeeLogo";

interface DigitalMembershipCardProps {
  member: ClubMemberProfile;
  pointsBalance: number;
  tier: ClubTier;
}

/**
 * Generates a deterministic decorative verification matrix SVG from the member ID
 * so each digital card displays a unique scannable visual pattern.
 */
function MemberQrPattern({ seed }: { seed: string }) {
  const cells: boolean[] = [];
  for (let i = 0; i < 49; i++) {
    const code = seed.charCodeAt(i % seed.length) + i * 17;
    cells.push(code % 3 !== 0);
  }

  return (
    <div className="rounded-2xl bg-white p-2 shadow-xs">
      <svg
        viewBox="0 0 70 70"
        className="h-16 w-16"
        role="img"
        aria-label={`Digital membership QR badge for ${seed}`}
      >
        {/* Corner finder squares */}
        <rect x="2" y="2" width="18" height="18" rx="3" fill="none" stroke="#1B3B2B" strokeWidth="3" />
        <rect x="7" y="7" width="8" height="8" rx="1" fill="#1B3B2B" />

        <rect x="50" y="2" width="18" height="18" rx="3" fill="none" stroke="#1B3B2B" strokeWidth="3" />
        <rect x="55" y="7" width="8" height="8" rx="1" fill="#1B3B2B" />

        <rect x="2" y="50" width="18" height="18" rx="3" fill="none" stroke="#1B3B2B" strokeWidth="3" />
        <rect x="7" y="55" width="8" height="8" rx="1" fill="#1B3B2B" />

        {cells.map((filled, idx) => {
          const row = Math.floor(idx / 7);
          const col = idx % 7;
          const inCorner =
            (row < 3 && col < 3) ||
            (row < 3 && col > 3) ||
            (row > 3 && col < 3);
          if (inCorner || !filled) return null;
          return (
            <rect
              key={idx}
              x={4 + col * 9}
              y={4 + row * 9}
              width="6"
              height="6"
              rx="1.5"
              fill="#1B3B2B"
            />
          );
        })}
      </svg>
    </div>
  );
}

export function DigitalMembershipCard({
  member,
  pointsBalance,
  tier,
}: DigitalMembershipCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(member.memberId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest via-forest to-forest-dark p-6 text-ivory shadow-md sm:p-8">
      {/* Subtle botanical card sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-sage/20 blur-2xl"
      />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <NappeeLogo size="sm" showAttribution={false} />
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-ivory/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-sage-light">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{tier}</span>
            </span>
            <h2 className="font-editorial mt-1 text-xl font-semibold !text-ivory sm:text-2xl">
              Nappee Baby Club
            </h2>
          </div>
        </div>

        <MemberQrPattern seed={member.memberId} />
      </div>

      <div className="relative mt-6 grid grid-cols-1 gap-4 border-t border-ivory/15 pt-5 sm:grid-cols-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-ivory/70">
            Member
          </p>
          <p className="mt-0.5 text-base font-semibold text-ivory">
            {member.parentName}
          </p>
          {member.babyName && (
            <p className="text-xs text-sage-light/90">
              Celebrating {member.babyName}
            </p>
          )}
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-wider text-ivory/70">
            Membership ID
          </p>
          <div className="mt-0.5 flex items-center gap-2">
            <code className="text-sm font-bold tracking-wide text-ivory">
              {member.memberId}
            </code>
            <button
              type="button"
              onClick={handleCopyId}
              aria-label="Copy Membership ID"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ivory/15 text-ivory hover:bg-ivory/25"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
          <p className="text-xs text-ivory/75">Size: {member.preferredSize}</p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-wider text-ivory/70">
            Loyalty Balance
          </p>
          <p className="font-editorial mt-0.5 text-3xl font-semibold text-ivory">
            {pointsBalance}{" "}
            <span className="font-sans text-xs font-medium text-sage-light">
              pts
            </span>
          </p>
          {member.linkedPassportCode && (
            <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-sage-light">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tree: {member.linkedPassportCode}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
