import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  EARLY_MILESTONES,
  INTERACTIVE_PARENT_CHECKLIST,
  MOTHER_CARE_PILLARS,
  PAEDIATRICIAN_QUESTIONS,
  getPublishedParentTopics,
} from "../src/data/parents-guide.ts";
import {
  filterPublishedHospitals,
  getPublishedHospitals,
  type HospitalListing,
} from "../src/data/hospitals.ts";
import { getPublishedTreeUpdates } from "../src/data/tree-updates.ts";
import {
  filterHospitals,
  filterTreeUpdates,
  validateFeedbackForm,
  validateHospitalEnquiry,
  validatePassportCode,
} from "../src/lib/validation.ts";

describe("Approval & publishing gates", () => {
  it("keeps unapproved medical instructions unpublished in Parents Guide", () => {
    const published = getPublishedParentTopics();
    assert.ok(published.length >= 6);
    assert.ok(MOTHER_CARE_PILLARS.length === 4);
    assert.ok(EARLY_MILESTONES.length === 3);
    assert.ok(INTERACTIVE_PARENT_CHECKLIST.length >= 6);
    assert.ok(PAEDIATRICIAN_QUESTIONS.length >= 6);
    for (const topic of published) {
      assert.equal(topic.reviewStatus, "approved");
      assert.notEqual(topic.id, "unapproved-clinical-protocol-draft");
    }
  });

  it("lists zero hospitals while none are onboarded and enforces approval gating", () => {
    assert.equal(getPublishedHospitals({ includeSample: true }).length, 0);
    assert.equal(getPublishedHospitals({ includeSample: false }).length, 0);

    const fixture: HospitalListing[] = [
      {
        id: "h1",
        name: "Approved Live Hospital",
        locality: "Gokulam",
        address: "1st Main, Gokulam",
        approved: true,
        logoApproved: false,
        isSample: false,
      },
      {
        id: "h2",
        name: "Pending Hospital",
        locality: "Vijayanagar",
        address: "Pending",
        approved: false,
        logoApproved: false,
        isSample: false,
      },
    ];
    const published = filterPublishedHospitals(fixture, { includeSample: false });
    assert.equal(published.length, 1);
    assert.equal(published[0]?.id, "h1");
  });

  it("hides sample tree updates when includeSample is false", () => {
    const devUpdates = getPublishedTreeUpdates({ includeSample: true });
    assert.ok(devUpdates.length > 0);

    const prodUpdates = getPublishedTreeUpdates({ includeSample: false });
    assert.equal(prodUpdates.length, 0);
  });
});

describe("Search and filter behaviour", () => {
  const sampleHospitals: HospitalListing[] = [
    {
      id: "fixture-1",
      name: "Test Hospital A",
      locality: "Vijayanagar",
      address: "High Tension Road, Vijayanagar, Mysuru",
      approved: true,
      logoApproved: false,
      isSample: false,
    },
    {
      id: "fixture-2",
      name: "Test Hospital B",
      locality: "Jayalakshmipuram",
      address: "12th Main, Jayalakshmipuram, Mysuru",
      approved: true,
      logoApproved: false,
      isSample: false,
    },
  ];
  const sampleUpdates = getPublishedTreeUpdates({ includeSample: true });

  it("filters hospitals by name and locality and handles empty matches", () => {
    const byLocality = filterHospitals(sampleHospitals, "", "Vijayanagar");
    assert.equal(byLocality.length, 1);
    assert.equal(byLocality[0]?.locality, "Vijayanagar");

    const empty = filterHospitals(sampleHospitals, "NonexistentClinic", "all");
    assert.equal(empty.length, 0);
  });

  it("filters tree updates by species and location and handles empty matches", () => {
    const bySpecies = filterTreeUpdates(sampleUpdates, "Neem", "all");
    assert.equal(bySpecies.length, 1);

    const empty = filterTreeUpdates(
      sampleUpdates,
      "Neem",
      "Hebbal Community Grove, Mysuru"
    );
    assert.equal(empty.length, 0);
  });
});

describe("Passport and form validation", () => {
  it("validates and normalizes passport codes cleanly", () => {
    assert.equal(validatePassportCode("").valid, false);
    assert.equal(validatePassportCode("abc").valid, false);
    assert.equal(validatePassportCode("baby name@test").valid, false);

    const ok = validatePassportCode("  gb-mys-2026-0142 ");
    assert.equal(ok.valid, true);
    assert.equal(ok.normalized, "GB-MYS-2026-0142");
  });

  it("keeps contact details optional unless parent requests a reply", () => {
    const anonymous = validateFeedbackForm({
      fit: "Snug & comfortable",
      comfort: "Very soft on baby’s skin",
      overallExperience: "5 — Excellent",
      wantsReply: false,
    });
    assert.equal(anonymous.valid, true);

    const missingReplyDetails = validateFeedbackForm({
      fit: "Snug & comfortable",
      comfort: "Very soft on baby’s skin",
      overallExperience: "5 — Excellent",
      wantsReply: true,
      contactName: "",
      contactDetail: "",
    });
    assert.equal(missingReplyDetails.valid, false);
    if (!missingReplyDetails.valid) {
      assert.ok(missingReplyDetails.errors.contactName);
      assert.ok(missingReplyDetails.errors.contactDetail);
    }
  });

  it("validates hospital partner enquiry required fields", () => {
    const invalid = validateHospitalEnquiry({
      hospitalName: "",
      locality: "",
      contactPerson: "",
      emailOrPhone: "",
    });
    assert.equal(invalid.valid, false);

    const valid = validateHospitalEnquiry({
      hospitalName: "Mysuru Maternity Clinic",
      locality: "Gokulam, Mysuru",
      contactPerson: "Dr. Rao",
      emailOrPhone: "+91 821 255 0000",
    });
    assert.equal(valid.valid, true);
  });
});
