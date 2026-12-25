"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PersonAvatars, { type Person } from "@/app/components/PersonAvatars";
import WgScopeBadges from "@/app/components/WgScopeBadges";
import type { WgRegion } from "@prisma/client";

type HomeWg = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  requiredClass: "any" | "associate";
  region: WgRegion;
  language: string;
  visibility: "public" | "private";
  leads: Person[];
};

// The home "Working groups" board, fetched client-side so it always reflects the
// DB even though the home page is ISR-cached (see /api/home-working-groups).
export default function HomeWorkingGroups() {
  const [groups, setGroups] = useState<HomeWg[] | null>(null);

  useEffect(() => {
    fetch("/api/home-working-groups")
      .then((r) => r.json())
      .then(setGroups)
      .catch(() => setGroups([]));
  }, []);

  if (groups?.length === 0) {
    return (
      <p className="text-sm text-muted">Working groups will be announced soon.</p>
    );
  }

  if (groups === null) {
    return (
      <div className="group-grid" aria-busy="true" aria-label="Loading working groups">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="group-cell group-cell-loading" />
        ))}
      </div>
    );
  }

  return (
    <div className="group-grid">
      {groups.map((wg) => (
        <Link
          key={wg.id}
          href={`/working-groups/${wg.slug}`}
          className="group-cell"
        >
          <h3 className="display text-2xl">{wg.name}</h3>
          {wg.description && wg.description !== wg.name && (
            <p className="text-muted line-clamp-3">{wg.description}</p>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-sm text-muted">
            <PersonAvatars people={wg.leads} size={24} max={5} />
            {wg.visibility === "private" && (
              <span className="badge badge-amber">Private</span>
            )}
            <WgScopeBadges region={wg.region} language={wg.language} />
            {wg.requiredClass === "associate" && (
              <span className="badge badge-purple">Associate only</span>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
