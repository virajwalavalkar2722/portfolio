import { MetadataRoute } from "next";

const BASE_URL = "https://virajwalavalkar.dev";

const PROJECT_IDS = [
  "nyaymitra",
  "aeromen",
  "pulp",
  "aegisapi",
  "erp",
  "evalez",
  "eduweb",
  "grilli",
  "polyzon",
  "skyscan",
  "solfit",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const projectEntries: MetadataRoute.Sitemap = PROJECT_IDS.map((id) => ({
    url: `${BASE_URL}/projects/${id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    ...projectEntries,
  ];
}
