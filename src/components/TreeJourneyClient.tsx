"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, CheckCircle2, MapPin, Sprout, Trees } from "lucide-react";
import type { TreePlantationUpdate } from "@/data/tree-updates";
import { withBasePath } from "@/lib/config";
import { filterTreeUpdates } from "@/lib/validation";

interface TreeJourneyClientProps {
  updates: TreePlantationUpdate[];
}

export function TreeJourneyClient({ updates }: TreeJourneyClientProps) {
  const [selectedSpecies, setSelectedSpecies] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const speciesOptions = useMemo(
    () => Array.from(new Set(updates.map((u) => u.species))),
    [updates]
  );
  const locationOptions = useMemo(
    () => Array.from(new Set(updates.map((u) => u.location))),
    [updates]
  );

  const filtered = useMemo(
    () => filterTreeUpdates(updates, selectedSpecies, selectedLocation),
    [updates, selectedSpecies, selectedLocation]
  );

  if (updates.length === 0) {
    return (
      <div className="overflow-hidden rounded-[2rem] border border-sage-border bg-white shadow-xs">
        <div className="grid grid-cols-1 items-center md:grid-cols-12">
          <div className="relative aspect-[4/3] w-full md:col-span-5 md:aspect-auto md:min-h-[300px]">
            <Image
              src={withBasePath("/images/growth-update.jpg")}
              alt="Fresh tender green leaves sprouting from a young sapling in morning sunlight"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4 p-7 sm:p-10 md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-sage-light px-3.5 py-1 text-xs font-semibold text-forest">
              <Trees className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Verified Updates Only</span>
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-forest sm:text-3xl">
              First verified plantation stories coming soon
            </h2>
            <p className="text-sm leading-relaxed text-earth sm:text-base">
              We publish only real photographs and verified growth updates from
              Parisara Samrakshana Foundation plantation drives—never sample or
              placeholder impact figures.
            </p>
            <div className="pt-1">
              <Link
                href="/hospitals"
                className="inline-flex min-h-[46px] items-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-dark"
              >
                View Participating Hospitals
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 rounded-3xl border border-sage-border bg-white p-5 shadow-xs sm:grid-cols-2 sm:p-6">
        <div>
          <label
            htmlFor="filter-species"
            className="block text-sm font-semibold text-forest"
          >
            Filter by Species
          </label>
          <select
            id="filter-species"
            value={selectedSpecies}
            onChange={(e) => setSelectedSpecies(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-base text-forest"
          >
            <option value="all">All species</option>
            {speciesOptions.map((species) => (
              <option key={species} value={species}>
                {species}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-location"
            className="block text-sm font-semibold text-forest"
          >
            Filter by Location
          </label>
          <select
            id="filter-location"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-2xl border border-sage-border bg-ivory px-4 text-base text-forest"
          >
            <option value="all">All planting locations</option>
            {locationOptions.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl border border-sage-border bg-white shadow-xs"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="relative aspect-[4/3] w-full md:col-span-5 md:aspect-auto md:min-h-[260px]">
                  <Image
                    src={withBasePath(item.photoUrl)}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:col-span-7 sm:p-7">
                  <div>
                    <span className="rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
                      {item.stage}
                    </span>

                    <h2 className="font-editorial mt-3 text-2xl font-semibold text-forest">
                      {item.species}{" "}
                      {item.scientificName && (
                        <span className="text-base font-normal italic text-earth">
                          ({item.scientificName})
                        </span>
                      )}
                    </h2>

                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-earth sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-sage" aria-hidden="true" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-sage" aria-hidden="true" />
                        Planted {item.plantingDate} · Updated {item.updateDate}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-earth sm:text-base">
                      {item.summary}
                    </p>
                  </div>

                  {item.careActivities.length > 0 && (
                    <div className="mt-5 border-t border-sage-border/60 pt-4">
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                        <Sprout className="h-4 w-4" aria-hidden="true" />
                        <span>Care Updates</span>
                      </p>
                      <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {item.careActivities.map((act, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-earth sm:text-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage"
                              aria-hidden="true"
                            />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-sage-border bg-white p-8 text-center shadow-xs">
          <p className="font-editorial text-xl font-semibold text-forest">
            No updates match both filters
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSpecies("all");
              setSelectedLocation("all");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-dark"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
