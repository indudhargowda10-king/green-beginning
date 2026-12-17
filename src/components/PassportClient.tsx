"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  Calendar,
  Camera,
  Clock,
  Info,
  Lock,
  MapPin,
  Search,
  ShieldCheck,
  Sprout,
  TreePine,
} from "lucide-react";
import {
  SAMPLE_PASSPORT_RECORDS,
  type PassportRecord,
  type PassportStatus,
} from "@/data/passport";
import { withBasePath } from "@/lib/config";
import { validatePassportCode } from "@/lib/validation";

interface PassportClientProps {
  isBackendConfigured: boolean;
  initialCode?: string;
}

type ViewState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "record"; record: PassportRecord };

const STATUS_STYLES: Record<
  PassportStatus,
  { bg: string; border: string; dot: string }
> = {
  "Awaiting planting": {
    bg: "bg-amber-50 text-amber-950",
    border: "border-amber-300",
    dot: "bg-amber-500",
  },
  Planted: {
    bg: "bg-sage-light text-forest",
    border: "border-sage-border",
    dot: "bg-sage",
  },
  "Growth update available": {
    bg: "bg-forest text-ivory",
    border: "border-forest",
    dot: "bg-emerald-300",
  },
};

export function PassportClient({
  isBackendConfigured,
  initialCode = "",
}: PassportClientProps) {
  const [codeInput, setCodeInput] = useState(initialCode);
  const [viewState, setViewState] = useState<ViewState>(() => {
    if (!isBackendConfigured) {
      return { kind: "record", record: SAMPLE_PASSPORT_RECORDS["SAMPLE-GROWTH"] };
    }
    return { kind: "idle" };
  });

  useEffect(() => {
    const queryCode =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("code") || ""
        : "";
    const resolvedCode = initialCode || queryCode;
    if (resolvedCode && !initialCode) {
      setCodeInput(resolvedCode);
    }
    if (!resolvedCode || !isBackendConfigured) return;
    void lookupLiveCode(resolvedCode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCode, isBackendConfigured]);

  async function lookupLiveCode(rawCode: string) {
    const check = validatePassportCode(rawCode);
    if (!check.valid) {
      setViewState({
        kind: "error",
        message: check.error || "Invalid hospital access code.",
      });
      return;
    }

    setViewState({ kind: "loading" });
    try {
      const response = await fetch("/api/passport", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: check.normalized }),
      });

      const data = (await response.json()) as {
        found?: boolean;
        record?: PassportRecord;
        error?: string;
      };

      if (!response.ok || !data.found || !data.record) {
        setViewState({
          kind: "error",
          message:
            data.error ||
            "No matching tree passport was found for that access code.",
        });
        return;
      }

      setViewState({ kind: "record", record: data.record });
    } catch {
      setViewState({
        kind: "error",
        message:
          "We could not reach the passport verification service. Please check your connection and try again.",
      });
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isBackendConfigured) return;
    void lookupLiveCode(codeInput);
  };

  return (
    <div className="space-y-8">
      {/* Privacy Protection Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-sage-border bg-white px-4 py-3.5 text-sm text-earth shadow-xs">
        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-forest">
            Family privacy protected:
          </strong>{" "}
          Baby names, parent details and hospital ward records are never stored
          in URLs, public pages or social share previews. Only your tree’s ID,
          species, general area and growth updates appear here.
        </p>
      </div>

      {/* Access Code Lookup Card */}
      <section
        aria-labelledby="passport-lookup-heading"
        className="rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="passport-lookup-heading"
            className="font-editorial text-2xl font-semibold text-forest"
          >
            Open Your Baby’s Tree Passport
          </h2>
          {!isBackendConfigured && (
            <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950">
              Live Lookup Disabled
            </span>
          )}
        </div>

        {!isBackendConfigured && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50/90 px-4 py-3.5 text-sm text-amber-950"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                Hospital passport database not yet connected
              </p>
              <p className="mt-0.5 leading-relaxed opacity-90">
                Real hospital access-code lookup is disabled until{" "}
                <code>PASSPORT_API_URL</code> is configured. Below is a clearly
                labelled <strong>Sample Passport</strong> showing how your
                baby’s tree record will appear.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
          <label
            htmlFor="passport-access-code"
            className="block text-sm font-semibold text-forest"
          >
            Hospital Access Code
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="passport-access-code"
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                disabled={!isBackendConfigured}
                placeholder={
                  isBackendConfigured
                    ? "Enter code (e.g. GB-MYS-2026-0142)"
                    : "Live code lookup disabled until backend is connected"
                }
                autoComplete="off"
                className="min-h-[50px] w-full rounded-2xl border border-sage-border bg-ivory pl-11 pr-4 text-base text-forest uppercase placeholder:normal-case placeholder:text-muted/70 disabled:cursor-not-allowed disabled:bg-ivory-warm/70 disabled:opacity-75"
              />
            </div>
            <button
              type="submit"
              disabled={!isBackendConfigured || viewState.kind === "loading"}
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-base font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <span>
                {viewState.kind === "loading" ? "Checking..." : "View Passport"}
              </span>
            </button>
          </div>
        </form>

        {!isBackendConfigured && (
          <div className="mt-6 border-t border-sage-border/60 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Sample Passport Preview States (Example Layout Only)
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setViewState({
                    kind: "record",
                    record: SAMPLE_PASSPORT_RECORDS["SAMPLE-GROWTH"],
                  })
                }
                className="min-h-[40px] rounded-full border border-sage-border bg-sage-light/70 px-4 py-1.5 text-xs font-semibold text-forest hover:bg-sage-light"
              >
                Sample: Growth update available
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewState({
                    kind: "record",
                    record: SAMPLE_PASSPORT_RECORDS["SAMPLE-PLANTED"],
                  })
                }
                className="min-h-[40px] rounded-full border border-sage-border bg-ivory px-4 py-1.5 text-xs font-semibold text-forest hover:bg-ivory-warm"
              >
                Sample: Planted (No updates yet)
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewState({
                    kind: "record",
                    record: SAMPLE_PASSPORT_RECORDS["SAMPLE-AWAITING"],
                  })
                }
                className="min-h-[40px] rounded-full border border-sage-border bg-ivory px-4 py-1.5 text-xs font-semibold text-forest hover:bg-ivory-warm"
              >
                Sample: Awaiting planting
              </button>
              <button
                type="button"
                onClick={() => setViewState({ kind: "loading" })}
                className="min-h-[40px] rounded-full border border-sage-border bg-white px-4 py-1.5 text-xs font-medium text-earth hover:bg-ivory-warm"
              >
                Preview: Loading state
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewState({
                    kind: "error",
                    message:
                      "We couldn’t match that sample code. Please check the characters on your hospital welcome card and try again.",
                  })
                }
                className="min-h-[40px] rounded-full border border-sage-border bg-white px-4 py-1.5 text-xs font-medium text-earth hover:bg-ivory-warm"
              >
                Preview: Invalid-code state
              </button>
            </div>
          </div>
        )}
      </section>

      {viewState.kind === "loading" && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-3xl border border-sage-border bg-white p-8 shadow-xs"
        >
          <div className="flex items-center gap-3 text-forest">
            <Clock className="h-5 w-5 animate-spin" aria-hidden="true" />
            <p className="font-semibold">
              Verifying your Green Baby Passport securely...
            </p>
          </div>
          <div className="mt-5 space-y-3">
            <div className="h-6 w-48 rounded-lg bg-ivory-warm" />
            <div className="h-24 w-full rounded-2xl bg-ivory-warm/70" />
          </div>
        </div>
      )}

      {viewState.kind === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3.5 rounded-3xl border border-red-200 bg-red-50/90 p-6 text-red-950"
        >
          <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <div>
            <h3 className="font-editorial text-xl font-semibold text-red-950">
              Access Code Not Recognised
            </h3>
            <p className="mt-1 text-sm leading-relaxed">{viewState.message}</p>
          </div>
        </div>
      )}

      {viewState.kind === "record" && (
        <PassportRecordCard record={viewState.record} />
      )}
    </div>
  );
}

function PassportRecordCard({ record }: { record: PassportRecord }) {
  const statusStyle = STATUS_STYLES[record.status];

  return (
    <article
      aria-label="Tree Passport Record"
      className="overflow-hidden rounded-3xl border border-sage-border bg-white shadow-sm"
    >
      {record.isSample && (
        <div className="border-b border-amber-200 bg-amber-50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-amber-950">
          Sample Passport Preview — Not a verified live tree record
        </div>
      )}

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Tree ID
            </span>
            <h3 className="font-editorial mt-1 text-3xl font-semibold text-forest">
              {record.treeId}
            </h3>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${statusStyle.bg} ${statusStyle.border}`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${statusStyle.dot}`}
              aria-hidden="true"
            />
            {record.status}
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-sage-border/70 bg-ivory/70 p-5 sm:grid-cols-3">
          <div>
            <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
              <TreePine className="h-4 w-4 text-sage" aria-hidden="true" />
              <span>Species</span>
            </dt>
            <dd className="mt-1 text-base font-semibold text-forest">
              {record.species ? (
                <>
                  {record.species}
                  {record.scientificName && (
                    <span className="block text-xs font-normal italic text-earth">
                      {record.scientificName}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-sm font-normal text-earth">
                  Assigned at planting
                </span>
              )}
            </dd>
          </div>

          <div>
            <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
              <Calendar className="h-4 w-4 text-sage" aria-hidden="true" />
              <span>Planting Date</span>
            </dt>
            <dd className="mt-1 text-base font-semibold text-forest">
              {record.plantingDate || (
                <span className="text-sm font-normal text-earth">
                  Pending planting batch
                </span>
              )}
            </dd>
          </div>

          <div>
            <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
              <MapPin className="h-4 w-4 text-sage" aria-hidden="true" />
              <span>General Planting Area</span>
            </dt>
            <dd className="mt-1 text-base font-semibold text-forest">
              {record.generalArea || "Community green zone"}
            </dd>
          </div>
        </dl>

        {record.careNote && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sage-border/60 bg-sage-light/55 px-4 py-3.5 text-sm text-forest">
            <Sprout className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{record.careNote}</p>
          </div>
        )}

        <div className="mt-8">
          <div className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-forest" aria-hidden="true" />
            <h4 className="font-editorial text-xl font-semibold text-forest">
              Photo Timeline
            </h4>
          </div>

          {record.photos.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {record.photos.map((photo) => (
                <figure
                  key={photo.id}
                  className="overflow-hidden rounded-2xl border border-sage-border bg-ivory"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={withBasePath(photo.url)}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="space-y-1 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-sage">
                      <span>{photo.stageLabel}</span>
                      <span>{photo.recordedAt}</span>
                    </div>
                    <p className="text-sm text-earth">{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-dashed border-sage-border bg-ivory/60 p-6 text-center">
              <p className="font-semibold text-forest">
                No growth photos shared yet
              </p>
              <p className="mt-1 text-sm text-earth">
                {record.status === "Awaiting planting"
                  ? "Photos will appear here after your baby’s sapling is planted in the next scheduled batch."
                  : "Your sapling has been planted! Field photos are uploaded after the first seasonal care check."}
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
