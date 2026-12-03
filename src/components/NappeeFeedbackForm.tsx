"use client";

import { useState } from "react";
import { CheckCircle2, MessageSquareHeart, Send } from "lucide-react";
import { validateFeedbackForm } from "@/lib/validation";
import { PreviewNotice } from "@/components/PreviewNotice";

interface NappeeFeedbackFormProps {
  isConfigured: boolean;
}

const FIT_OPTIONS = [
  "Snug & comfortable",
  "Slightly loose",
  "Slightly tight",
  "Leaked at waist or legs",
];

const COMFORT_OPTIONS = [
  "Very soft on baby’s skin",
  "Comfortable",
  "Fair — mild marks",
  "Needs improvement",
];

const EXPERIENCE_OPTIONS = [
  "5 — Excellent",
  "4 — Good",
  "3 — Okay",
  "2 — Below expectations",
  "1 — Poor",
];

export function NappeeFeedbackForm({ isConfigured }: NappeeFeedbackFormProps) {
  const [fit, setFit] = useState("");
  const [comfort, setComfort] = useState("");
  const [overallExperience, setOverallExperience] = useState("");
  const [diaperSize, setDiaperSize] = useState("");
  const [comments, setComments] = useState("");
  const [wantsReply, setWantsReply] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactDetail, setContactDetail] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const validation = validateFeedbackForm({
      fit,
      comfort,
      overallExperience,
      diaperSize,
      comments,
      wantsReply,
      contactName,
      contactDetail,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    if (!isConfigured) {
      setSubmitError(
        "Live feedback submission is disabled in preview until a destination endpoint is configured."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/feedback", {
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
        if (data.errors) setErrors(data.errors);
        setSubmitError(
          data.error || "Unable to submit feedback right now. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Network error submitting feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-sage-border bg-sage-light/70 p-8 text-center"
      >
        <CheckCircle2
          className="mx-auto h-10 w-10 text-forest"
          aria-hidden="true"
        />
        <h3 className="font-editorial mt-3 text-2xl font-semibold text-forest">
          Thank you for sharing your experience
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-earth">
          Your trial feedback has been received by the Nappee Mysuru team.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-sage-border bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-editorial flex items-center gap-2 text-2xl font-semibold text-forest">
            <MessageSquareHeart className="h-6 w-6 text-sage" aria-hidden="true" />
            <span>Trial Feedback Form</span>
          </h2>
          <p className="mt-1 text-sm text-earth">
            Share how Nappee felt for your baby. Contact details stay optional
            unless you would like a reply.
          </p>
        </div>

        {!isConfigured && (
          <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950">
            Preview Mode · Endpoint Unconfigured
          </span>
        )}
      </div>

      {!isConfigured && (
        <PreviewNotice
          tone="amber"
          title="Live form destination not yet configured"
          description="You can preview and validate the form fields below, while live submission stays disabled until FEEDBACK_WEBHOOK_URL is connected."
        />
      )}

      {/* Fit */}
      <fieldset className="space-y-2.5">
        <legend className="text-sm font-semibold text-forest">
          1. How was the diaper fit? <span className="text-red-700">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {FIT_OPTIONS.map((option) => (
            <label
              key={option}
              className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm transition-colors ${
                fit === option
                  ? "border-forest bg-sage-light/70 font-semibold text-forest"
                  : "border-sage-border bg-ivory/60 text-earth hover:bg-ivory-warm"
              }`}
            >
              <input
                type="radio"
                name="fit"
                value={option}
                checked={fit === option}
                onChange={(e) => setFit(e.target.value)}
                className="h-4 w-4 accent-forest"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.fit && (
          <p className="text-xs font-medium text-red-700">{errors.fit}</p>
        )}
      </fieldset>

      {/* Comfort */}
      <fieldset className="space-y-2.5">
        <legend className="text-sm font-semibold text-forest">
          2. How was the comfort on your baby’s skin?{" "}
          <span className="text-red-700">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {COMFORT_OPTIONS.map((option) => (
            <label
              key={option}
              className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm transition-colors ${
                comfort === option
                  ? "border-forest bg-sage-light/70 font-semibold text-forest"
                  : "border-sage-border bg-ivory/60 text-earth hover:bg-ivory-warm"
              }`}
            >
              <input
                type="radio"
                name="comfort"
                value={option}
                checked={comfort === option}
                onChange={(e) => setComfort(e.target.value)}
                className="h-4 w-4 accent-forest"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.comfort && (
          <p className="text-xs font-medium text-red-700">{errors.comfort}</p>
        )}
      </fieldset>

      {/* Overall Experience */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="feedback-experience"
            className="block text-sm font-semibold text-forest"
          >
            3. Overall experience <span className="text-red-700">*</span>
          </label>
          <select
            id="feedback-experience"
            value={overallExperience}
            onChange={(e) => setOverallExperience(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest"
          >
            <option value="">Select rating...</option>
            {EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.overallExperience && (
            <p className="mt-1 text-xs font-medium text-red-700">
              {errors.overallExperience}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="feedback-size"
            className="block text-sm font-semibold text-forest"
          >
            Size tried (optional)
          </label>
          <input
            id="feedback-size"
            type="text"
            value={diaperSize}
            onChange={(e) => setDiaperSize(e.target.value)}
            placeholder="e.g. Newborn / Small"
            className="mt-2 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-sm text-forest placeholder:text-muted/70"
          />
        </div>
      </div>

      {/* Additional Comments */}
      <div>
        <label
          htmlFor="feedback-comments"
          className="block text-sm font-semibold text-forest"
        >
          Notes or suggestions (optional)
        </label>
        <textarea
          id="feedback-comments"
          rows={3}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Anything else you noticed about absorbency, softness or packaging..."
          className="mt-2 w-full rounded-2xl border border-sage-border bg-ivory p-4 text-sm text-forest placeholder:text-muted/70"
        />
      </div>

      {/* Optional Reply Checkbox — Contact details requested ONLY when checked */}
      <div className="rounded-2xl border border-sage-border/80 bg-ivory-warm/60 p-4">
        <label className="flex min-h-[40px] cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={wantsReply}
            onChange={(e) => setWantsReply(e.target.checked)}
            className="mt-1 h-5 w-5 rounded accent-forest"
          />
          <div>
            <span className="block text-sm font-semibold text-forest">
              I would like a reply from the Nappee Mysuru team
            </span>
            <span className="block text-xs text-earth">
              Leave unchecked to submit completely anonymous feedback.
            </span>
          </div>
        </label>

        {wantsReply && (
          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-sage-border/60 pt-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="feedback-contact-name"
                className="block text-sm font-semibold text-forest"
              >
                Your Name <span className="text-red-700">*</span>
              </label>
              <input
                id="feedback-contact-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-white px-4 text-sm text-forest"
              />
              {errors.contactName && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {errors.contactName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="feedback-contact-detail"
                className="block text-sm font-semibold text-forest"
              >
                Phone or Email for Reply <span className="text-red-700">*</span>
              </label>
              <input
                id="feedback-contact-detail"
                type="text"
                value={contactDetail}
                onChange={(e) => setContactDetail(e.target.value)}
                placeholder="Phone number or email"
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-sage-border bg-white px-4 text-sm text-forest"
              />
              {errors.contactDetail && (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {errors.contactDetail}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {submitError && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {submitError}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={!isConfigured || submitting}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-base font-semibold text-ivory shadow-xs transition-colors hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-55"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>
            {!isConfigured
              ? "Live Submission Disabled (Preview)"
              : submitting
                ? "Submitting..."
                : "Submit Feedback"}
          </span>
        </button>

        {!isConfigured && (
          <button
            type="submit"
            className="min-h-[44px] rounded-full border border-sage-border px-5 py-2 text-xs font-semibold text-forest hover:bg-ivory-warm"
          >
            Validate Form Fields
          </button>
        )}
      </div>
    </form>
  );
}
