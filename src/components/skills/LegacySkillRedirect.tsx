"use client";

import { useEffect } from "react";

/**
 * Old inbound anchors from the retired data-analytics category, mapped to
 * their new engineering destinations. Only used by the noindex compatibility
 * page so that historic deep links still land somewhere useful.
 */
const legacyDestinations: Record<string, string> = {
  postgresql: "/skills/databases-integration/#postgresql",
  pandas: "/skills/databases-integration/#pandas",
  numpy: "/skills/databases-integration/#numpy",
  "csv-json-etl": "/skills/databases-integration/#csv-json-etl",
  "data-quality-rules": "/skills/databases-integration/#data-validation",
  "data-validation": "/skills/databases-integration/#data-validation",
  provenance: "/skills/databases-integration/#provenance-and-hashing",
  sql: "/skills/databases-integration/#sql",
  "healthcare-analytics": "/skills/healthcare-systems/",
  biostatistics: "/skills/databases-integration/",
  "statistical-reporting": "/skills/databases-integration/",
  "quality-metrics": "/skills/databases-integration/#data-validation",
  "scikit-learn": "/skills/software-engineering-architecture/",
};

export function LegacySkillRedirect() {
  useEffect(() => {
    const key = window.location.hash.replace(/^#/, "");
    const destination = legacyDestinations[key];
    if (destination) {
      window.location.replace(destination);
    }
  }, []);
  return null;
}
