import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CLINICAL_REVIEW_REFERENCES,
  ESSENTIAL_NEWBORN_CARE_CARDS,
  FIRST_CHECKUPS_QUESTIONS,
  PREPARING_HOME_CHECKLIST,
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
import {
  calculatePointsBalance,
  calculatePointsForOrder,
  generateMembershipId,
  resolveClubTier,
  validateClubRegistration,
} from "../src/lib/baby-club.ts";

describe("Approval & publishing gates", () => {
  it("keeps unapproved medical instructions unpublished in Parents Guide", () => {
    const published = getPublishedParentTopics();
    assert.equal(published.length, 5);
    assert.equal(ESSENTIAL_NEWBORN_CARE_CARDS.length, 4);
    assert.equal(PREPARING_HOME_CHECKLIST.length, 2);
    assert.equal(FIRST_CHECKUPS_QUESTIONS.length, 4);
    assert.equal(CLINICAL_REVIEW_REFERENCES.length, 3);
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

describe("Nappee Baby Club loyalty & membership logic", () => {
  it("validates registration inputs and generates formatted membership IDs", () => {
    const invalid = validateClubRegistration({
      parentName: "",
      preferredSize: "",
    });
    assert.equal(invalid.valid, false);
    assert.ok(invalid.errors.parentName);
    assert.ok(invalid.errors.preferredSize);

    const valid = validateClubRegistration({
      parentName: "Ananya",
      preferredSize: "Newborn (NB)",
    });
    assert.equal(valid.valid, true);

    const memberId = generateMembershipId("Ananya");
    assert.match(memberId, /^NBC-MYS-ANA-\d{4}$/);
  });

  it("calculates ledger balance, order points, and member tiers accurately", () => {
    assert.equal(calculatePointsForOrder(780), 78);
    assert.equal(calculatePointsForOrder(-50), 0);

    const balance = calculatePointsBalance([
      { id: "1", date: "2026-11-01", type: "bonus", pointsDelta: 50, title: "Bonus" },
      { id: "2", date: "2026-11-02", type: "earn", pointsDelta: 78, title: "Order" },
      { id: "3", date: "2026-11-03", type: "redeem", pointsDelta: -30, title: "Redeem" },
    ]);
    assert.equal(balance, 98);

    assert.equal(resolveClubTier(1), "Welcome Member");
    assert.equal(resolveClubTier(2), "Growing Member");
    assert.equal(resolveClubTier(5), "Champion Member");
  });
});
