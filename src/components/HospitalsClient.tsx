"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Send,
  X,
} from "lucide-react";
import type { HospitalListing } from "@/data/hospitals";
import { filterHospitals, validateHospitalEnquiry } from "@/lib/validation";

interface HospitalsClientProps {
  hospitals: HospitalListing[];
  isEnquiryConfigured: boolean;
  whatsappUrl: string;
  contactEmail: string;
}

export function HospitalsClient({
  hospitals,
  isEnquiryConfigured,
  whatsappUrl,
  contactEmail,
}: HospitalsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [locality, setLocality] = useState("all");

  // Simple Partner With Us enquiry form state
  const [hospitalName, setHospitalName] = useState("");
  const [address, setAddress] = useState("");
  const [coordinator, setCoordinator] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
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

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryErrorMsg("");

    const validation = validateHospitalEnquiry({
      hospitalName,
      address,
      coordinator,
      phone,
      email,
    });

    if (!validation.valid) {
      setEnquiryErrors(validation.errors);
      return;
    }

    setEnquiryErrors({});

    if (isEnquiryConfigured) {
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
      return;
    }

    if (contactEmail) {
      const subject = encodeURIComponent(
        `Green Beginning Hospital Partnership — ${validation.data.hospitalName}`
      );
      const body = encodeURIComponent(
        [
          `Hospital Name: ${validation.data.hospitalName}`,
          `Address / Locality: ${validation.data.address}`,
          `Coordinator: ${validation.data.coordinator}`,
          `Phone: ${validation.data.phone}`,
          `Email: ${validation.data.email}`,
        ].join("\n")
      );
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      return;
    }

    setEnquiryErrorMsg(
      "Form destination is not configured yet. Configure HOSPITAL_ENQUIRY_WEBHOOK_URL or NEXT_PUBLIC_CONTACT_EMAIL to enable direct submissions."
    );
  };

  const canSubmitDirectly = isEnquiryConfigured || Boolean(contactEmail);

  return (
    <div className="space-y-10">
      {/* Hospital Directory */}
      {hospitals.length === 0 ? (
        <div className="rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-light text-forest">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-forest">
                Hospital Name
              </h2>
              <p className="mt-1 text-sm text-earth">Locality, Mysuru, Karnataka</p>
              <span className="mt-2 inline-block rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
                Participating Hospital
              </span>
              <p className="mt-4 text-sm text-muted">
                Example layout – replace with verified hospital details once
                hospitals are onboarded.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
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
                  placeholder="Type hospital name or locality..."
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

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filtered.map((hospital) => (
                <article
                  key={hospital.id}
                  className="flex flex-col justify-between rounded-3xl border border-sage-border bg-white p-6 shadow-xs"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {hospital.locality}
                    </span>
                    <h2 className="font-editorial mt-3 text-2xl font-semibold text-forest">
                      {hospital.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-earth">
                      {hospital.address}
                    </p>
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
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setLocality("all");
                }}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-dark"
              >
                Reset search &amp; filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* For Parents + WhatsApp Contact */}
      <section
        aria-labelledby="for-parents-heading"
        className="flex flex-col justify-between gap-5 rounded-3xl border border-sage-border bg-sage-light/60 p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div className="space-y-1.5">
          <h2
            id="for-parents-heading"
            className="font-editorial text-2xl font-semibold text-forest"
          >
            For Parents
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-earth sm:text-base">
            Is your hospital participating? Contact the hospital maternity desk
            to learn how your baby’s tree will be planted.
          </p>
        </div>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Ask a Question on WhatsApp</span>
          </a>
        ) : (
          <span className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-sage-border bg-white px-5 py-2.5 text-xs font-medium text-earth">
            <MessageCircle className="h-4 w-4 text-sage" aria-hidden="true" />
            <span>WhatsApp contact activates once number is configured</span>
          </span>
        )}
      </section>

      {/* For Hospitals — Simple Enquiry Form */}
      <section
        id="partner-with-us"
        aria-labelledby="partner-heading"
        className="scroll-mt-24 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="space-y-1.5">
          <h2
            id="partner-heading"
            className="font-editorial text-2xl font-semibold text-forest sm:text-3xl"
          >
            For Hospitals
          </h2>
          <p className="text-sm text-earth sm:text-base">
            Interested in collaborating with us? Share your hospital details
            below.
          </p>
        </div>

        {enquirySent ? (
          <div
            role="status"
            className="mt-6 rounded-2xl border border-sage-border bg-sage-light/60 p-6 text-center"
          >
            <CheckCircle2
              className="mx-auto h-9 w-9 text-forest"
              aria-hidden="true"
            />
            <h3 className="font-editorial mt-2 text-xl font-semibold text-forest">
              Partnership enquiry received
            </h3>
            <p className="mt-1 text-sm text-earth">
              Our Parisara Samrakshana Foundation coordinator will connect with
              you shortly.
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
                Hospital name <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-hospital-name"
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
              />
              {enquiryErrors.hospitalName && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.hospitalName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-address"
                className="block text-sm font-semibold text-forest"
              >
                Address <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, locality & city"
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
              />
              {enquiryErrors.address && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.address}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-coordinator"
                className="block text-sm font-semibold text-forest"
              >
                Coordinator <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-coordinator"
                type="text"
                value={coordinator}
                onChange={(e) => setCoordinator(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
              />
              {enquiryErrors.coordinator && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.coordinator}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="partner-phone"
                className="block text-sm font-semibold text-forest"
              >
                Phone number <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
              />
              {enquiryErrors.phone && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.phone}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="partner-email"
                className="block text-sm font-semibold text-forest"
              >
                Email <span className="text-red-700">*</span>
              </label>
              <input
                id="partner-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
              />
              {enquiryErrors.email && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {enquiryErrors.email}
                </p>
              )}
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
                disabled={!canSubmitDirectly || submitting}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-55"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {!canSubmitDirectly
                    ? "Enquiry Endpoint Pending Setup"
                    : submitting
                      ? "Sending..."
                      : "Partner With Us"}
                </span>
              </button>
              {!canSubmitDirectly && (
                <span className="text-xs text-muted">
                  Activates once <code>HOSPITAL_ENQUIRY_WEBHOOK_URL</code> or{" "}
                  <code>NEXT_PUBLIC_CONTACT_EMAIL</code> is configured.
                </span>
              )}
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
