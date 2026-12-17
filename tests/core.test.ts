import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  filterPublishedHospitals,
  getPublishedHospitals,
  type HospitalListing,
} from "../src/data/hospitals.ts";
import {
  filterPublishedTreeUpdates,
  getPublishedTreeUpdates,
  type TreePlantationUpdate,
} from "../src/data/tree-updates.ts";
import { buildWhatsAppUrl } from "../src/lib/config.ts";
import {
  filterHospitals,
  filterTreeUpdates,
  validateHospitalEnquiry,
  validatePassportCode,
} from "../src/lib/validation.ts";

describe("Verified publishing gates", () => {
  it("lists zero hospitals until approved hospitals are onboarded and gates unapproved entries", () => {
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

  it("publishes zero sample tree records until verified updates exist", () => {
    assert.equal(getPublishedTreeUpdates().length, 0);

    const fixture: TreePlantationUpdate[] = [
      {
        id: "t1",
        species: "Neem",
        location: "Mysuru",
        plantingDate: "2026-12-10",
        updateDate: "2026-12-10",
        stage: "Newly Planted",
        summary: "Verified update",
        careActivities: [],
        photoUrl: "/images/plantation-sapling.jpg",
        photoAlt: "Sapling",
        published: true,
      },
      {
        id: "t2",
        species: "Honge",
        location: "Mysuru",
        plantingDate: "2026-12-10",
        updateDate: "2026-12-10",
        stage: "Newly Planted",
        summary: "Unpublished draft",
        careActivities: [],
        photoUrl: "/images/growth-update.jpg",
        photoAlt: "Leaves",
        published: false,
      },
    ];
    const published = filterPublishedTreeUpdates(fixture);
    assert.equal(published.length, 1);
    assert.equal(published[0]?.id, "t1");
  });
});

describe("Search, filtering and WhatsApp helper", () => {
  const hospitalsFixture: HospitalListing[] = [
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

  const updatesFixture: TreePlantationUpdate[] = [
    {
      id: "u1",
      species: "Neem",
      location: "Kukkarahalli Green Belt",
      plantingDate: "2026-12-01",
      updateDate: "2026-12-10",
      stage: "Newly Planted",
      summary: "Planted",
      careActivities: [],
      photoUrl: "/images/plantation-sapling.jpg",
      photoAlt: "Neem sapling",
      published: true,
    },
  ];

  it("filters hospitals by name and locality and handles empty matches", () => {
    const byLocality = filterHospitals(hospitalsFixture, "", "Vijayanagar");
    assert.equal(byLocality.length, 1);
    assert.equal(byLocality[0]?.locality, "Vijayanagar");

    const empty = filterHospitals(hospitalsFixture, "NonexistentClinic", "all");
    assert.equal(empty.length, 0);
  });

  it("filters tree updates by species and location", () => {
    assert.equal(filterTreeUpdates(updatesFixture, "Neem", "all").length, 1);
    assert.equal(
      filterTreeUpdates(updatesFixture, "Neem", "Other Zone").length,
      0
    );
  });

  it("formats WhatsApp URLs cleanly and omits empty numbers", () => {
    assert.equal(buildWhatsAppUrl("", "Hello"), "");
    assert.equal(
      buildWhatsAppUrl("+91 90606 05564", "Hello"),
      "https://wa.me/919060605564?text=Hello"
    );
  });

  it("validates and normalizes Green Baby Passport codes without PII", () => {
    assert.equal(validatePassportCode("").valid, false);
    assert.equal(validatePassportCode("abc").valid, false);
    assert.equal(validatePassportCode("baby name@test").valid, false);

    const ok = validatePassportCode("  gb-mys-2026-0142 ");
    assert.equal(ok.valid, true);
    assert.equal(ok.normalized, "GB-MYS-2026-0142");
  });

  it("validates hospital partner enquiry required fields", () => {
    const invalid = validateHospitalEnquiry({
      hospitalName: "",
      address: "",
      coordinator: "",
      phone: "",
      email: "not-an-email",
    });
    assert.equal(invalid.valid, false);

    const valid = validateHospitalEnquiry({
      hospitalName: "Mysuru Maternity Clinic",
      address: "Gokulam, Mysuru",
      coordinator: "Dr. Rao",
      phone: "+91 821 255 0000",
      email: "coordinator@clinic.example",
    });
    assert.equal(valid.valid, true);
  });
});
