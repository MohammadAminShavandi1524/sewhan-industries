export const newsItems = [
  {
    id: "cncCapacity",
    slug: "expansion-of-cnc-machining-capacity",
    date: "2015-11-18",
  },
  {
    id: "inspectionEquipment",
    slug: "introduction-of-new-inspection-equipment",
    date: "2015-08-07",
  },
  {
    id: "safetyTraining",
    slug: "annual-workplace-safety-training",
    date: "2015-05-22",
  },
  {
    id: "processImprovement",
    slug: "manufacturing-process-improvement-program",
    date: "2015-02-14",
  },
  {
    id: "anniversary",
    slug: "sewhan-industries-celebrates-10th-anniversary",
    date: "2014-10-10",
  },
  {
    id: "managementUpgrade",
    slug: "production-management-system-upgrade",
    date: "2013-06-03",
  },
] as const;

export type NewsItem = (typeof newsItems)[number];

export function getAllNews() {
  return [...newsItems].sort((a, b) => b.date.localeCompare(a.date));
}

export function getLatestNews(limit = 3) {
  return getAllNews().slice(0, limit);
}

export function getNewsBySlug(slug: string) {
  return newsItems.find((item) => item.slug === slug);
}

export function formatNewsDate(date: string) {
  return date.replace(/-/g, ".");
}
