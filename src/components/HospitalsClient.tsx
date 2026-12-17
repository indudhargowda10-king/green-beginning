"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  Navigation,
  Phone,
  Search,
  Send,
  X,
} from "lucide-react";
import type { HospitalListing } from "@/data/hospitals";
import { filterHospitals, validateHospitalEnquiry } from "@/lib/validation";
import { withBasePath } from "@/lib/config";
import { PreviewNotice } from "@/components/PreviewNotice";

interface HospitalsClientProps {
  hospitals: HospitalListing[];
  isEnquiryConfigured: boolean;
}

export function HospitalsClient({
  hospitals,
  isEnquiryConfigured,
}: HospitalsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [locality, setLocality] = useState("all");

  // Partner With Us enquiry form state
  const [hospitalName, setHospitalName] = useState("");
  const [partnerLocality, setPartnerLocality] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [monthlyBirthsEstimate, setMonthlyBirthsEstimate] = useState("");
  const [notes, setNotes] = useState("");
  const [enquiryErrors, setEnquiryErrors] = useState<Record<string, string>>({});
  const [enquiryErrorMsg, setEnquiryErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  const localities = useMemo(
    () => Array.from(new Set(hospitals.map((h) => h.locality))),
    [hospitals]
  );

  const filtered = useMemo(
    () => filterHospitals(hospitals, searchQuery, locality),
    [hospitals, searchQuery, locality]
  );

  const hasSampleOnly =
    hospitals.length > 0 && hospitals.every((h) => h.isSample);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryErrorMsg("");

    const validation = validateHospitalEnquiry({
      hospitalName,
      locality: partnerLocality,
      contactPerson,
      emailOrPhone,
      monthlyBirthsEstimate,
      notes,
    });

    if (!validation.valid) {
      setEnquiryErrors(validation.errors);
      return;
    }

    setEnquiryErrors({});
    if (!isEnquiryConfigured) {
      setEnquiryErrorMsg(
        "Partner enquiries are in preview mode until HOSPITAL_ENQUIRY_WEBHOOK_URL is configured."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/hospital-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const data = (await response.json()) as {
        accepted?: boolean;
        error?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.accepted) {
        if (data.errors) setEnquiryErrors(data.errors);
        setEnquiryErrorMsg(
          data.error || "Unable to send partnership enquiry right now."
        );
        return;
      }

      setEnquirySent(true);
    } catch {
      setEnquiryErrorMsg("Network error sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Directory Search & Filter */}
      {hospitals.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-sage-border bg-white p-10 text-center shadow-xs">
          <Building2
            className="mx-auto h-10 w-10 text-sage"
            aria-hidden="true"
          />
          <h2 className="font-editorial mt-4 text-2xl font-semibold text-forest">
            Approved hospital listings coming soon
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-earth">
            Hospital names and logos are published only after formal approval
            with each participating maternity team. Are you a hospital
            coordinator? Use the Partner With Us form below.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {hasSampleOnly && (
            <PreviewNotice
              tone="amber"
              title="Showing Sample Hospital Listings (Development Preview)"
              description="These sample Mysuru hospital entries demonstrate search, locality filtering, phone and directions links. Real hospital names and logos are published only after approval."
            />
          )}

          {/* Search & Locality Filter Bar */}
          <div className="grid grid-cols-1 gap-4 rounded-3xl border border-sage-border bg-white p-5 shadow-xs sm:grid-cols-12 sm:p-6">
            <div className="sm:col-span-7">
              <label
                htmlFor="hospital-search"
                className="block text-sm font-semibold text-forest"
              >
                Search by hospital name
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="hospital-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type hospital name or street..."
                  className="min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory pl-11 pr-11 text-base text-forest placeholder:text-muted/70"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear hospital search"
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-muted hover:bg-ivory-warm hover:text-forest"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="hospital-locality"
                className="block text-sm font-semibold text-forest"
              >
                Filter by locality
              </label>
              <select
                id="hospital-locality"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="mt-2 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-base text-forest"
              >
                <option value="all">All localities ({hospitals.length})</option>
                {localities.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Hospital Cards or Empty Search State */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filtered.map((hospital) => (
                <article
                  key={hospital.id}
                  className="flex flex-col justify-between rounded-3xl border border-sage-border bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {hospital.locality}
                      </span>
                      {hospital.isSample && (
                        <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-950">
                          Sample Listing
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      {hospital.logoApproved && hospital.logoUrl && (
                        <img
                          src={withBasePath(hospital.logoUrl)}
                          alt={`${hospital.name} logo`}
                          className="h-12 w-12 rounded-xl border border-sage-border object-contain p-1"
                        />
                      )}
                      <h2 className="font-editorial text-2xl font-semibold text-forest">
                        {hospital.name}
                      </h2>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-earth">
                      {hospital.address}
                    </p>

                    {hospital.participationInfo && (
                      <p className="mt-3 rounded-2xl bg-ivory/80 px-3.5 py-2.5 text-xs leading-relaxed text-forest">
                        {hospital.participationInfo}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3 border-t border-sage-border/60 pt-4">
                    {hospital.phone && (
                      <a
                        href={`tel:${hospital.phone.replace(/\s+/g, "")}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-sage-border bg-ivory px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-sage-light"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call Hospital</span>
                      </a>
                    )}
                    {hospital.directionsUrl && (
                      <a
                        href={hospital.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-ivory transition-colors hover:bg-forest-dark"
                      >
                        <Navigation className="h-4 w-4" aria-hidden="true" />
                        <span>Directions</span>
                      </a>
                    )}
                    {hospital.websiteUrl && (
                      <a
                        href={hospital.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-sage-border bg-white px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-ivory-warm"
                      >
                        <Globe className="h-4 w-4" aria-hidden="true" />
                        <span>Website</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-sage-border bg-white p-8 text-center shadow-xs">
              <p className="font-editorial text-xl font-semibold text-forest">
                No participating hospitals matched your search
              </p>
              <p className="mt-2 text-sm text-earth">
                Try searching with another hospital name or resetting the
                locality filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setLocality("all");
                }}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-dark"
              >
                Reset search & filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Partner With Us Section */}
      <section
        aria-labelledby="partner-heading"
        className="rounded-3xl border border-sage-border bg-ivory-warm/75 p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2
              id="partner-heading"
              className="font-editorial text-2xl font-semibold text-forest sm:text-3xl"
            >
              Partner With Us
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-earth sm:text-base">
              Representing a maternity hospital or birthing centre? Share your
              details to onboard with Green Beginning and Nappee Mysuru.
            </p>
          </div>
          {!isEnquiryConfigured && (
            <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950">
              Preview Mode · Endpoint Unconfigured
            </span>
          )}
        </div>

        {!isEnquiryConfigured && (
          <div className="mt-4">
            <PreviewNotice
              tone="amber"
              title="Hospital enquiry destination not yet configured"
              description="Live enquiries activate automatically once HOSPITAL_ENQUIRY_WEBHOOK_URL is configured."
            />
          </div>
        )}

        {enquirySent ? (
          <div
            role="status"
            className="mt-6 rounded-2xl border border-sage-border bg-white p-6 text-center"
          >
            <CheckCircle2
              className="mx-auto h-9 w-9 text-forest"
              aria-hidden="true"
            />
            <h3 className="font-editorial mt-2 text-xl font-semibold text-forest">
              Partnership enquiry received
            </h3>
            <p className="mt-1 text-sm text-earth">
              Our Nappee Mysuru hospital onboarding coordinator will get in
              touch shortly.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleEnquirySubmit}
            noValidate
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <div>
              <label
                htmlFor="partner-hospital-name"
                className="block text-sm font-semibold text-forest"
              >
                Hospital / Maternity Centre Name{" "}
                <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-hospital-name"
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-white px-4 text-sm text-forest"
              />
              {enquiryErrors.hospitalName && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.hospitalName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-locality"
                className="block text-sm font-semibold text-forest"
              >
                Locality & City <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-locality"
                type="text"
                value={partnerLocality}
                onChange={(e) => setPartnerLocality(e.target.value)}
                placeholder="e.g. Gokulam, Mysuru"
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-white px-4 text-sm text-forest"
              />
              {enquiryErrors.locality && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.locality}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-contact-person"
                className="block text-sm font-semibold text-forest"
              >
                Coordinator Name <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-contact-person"
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-white px-4 text-sm text-forest"
              />
              {enquiryErrors.contactPerson && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.contactPerson}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-contact-info"
                className="block text-sm font-semibold text-forest"
              >
                Official Phone or Email <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-contact-info"
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-white px-4 text-sm text-forest"
              />
              {enquiryErrors.emailOrPhone && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.emailOrPhone}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="partner-notes"
                className="block text-sm font-semibold text-forest"
              >
                Notes or monthly birth volume (optional)
              </label>
              <textarea
                id="partner-notes"
                rows={2}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setMonthlyBirthsEstimate("");
                }}
                placeholder="Share your maternity ward coordinator timings or questions..."
                className="mt-1.5 w-full rounded-2xl border border-sage-border bg-white p-4 text-sm text-forest"
              />
            </div>

            {enquiryErrorMsg && (
              <p
                role="alert"
                className="text-sm font-medium text-red-700 sm:col-span-2"
              >
                {enquiryErrorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={!isEnquiryConfigured || submitting}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-55"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {!isEnquiryConfigured
                    ? "Enquiry Disabled (Preview)"
                    : submitting
                      ? "Sending..."
                      : "Send Partnership Enquiry"}
                </span>
              </button>

              {!isEnquiryConfigured && (
                <button
                  type="submit"
                  className="min-h-[44px] rounded-full border border-sage-border bg-white px-5 py-2 text-xs font-semibold text-forest hover:bg-ivory"
                >
                  Validate Enquiry Form
                </button>
              )}
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
