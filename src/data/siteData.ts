export interface CmsPage {
  slug: string
  template: string
  title: string
  markdown: string
}

export const SITE_METADATA = {
  title: "Linceo Today",
  description: "A website for my son",
  author: "Taylor Young",
}

export const LINCEO_BIRTHDAY = "2020-09-01T00:00:00.000Z"

export const CMS_PAGES: CmsPage[] = [
  {
    slug: "about",
    template: "page",
    title: "About Linceo",
    markdown:
      "Welcome to **Linceo Today**, a photo and live-photo archive celebrating Linceo's adventures and milestones.",
  },
  {
    slug: "milestones",
    template: "page",
    title: "Milestones",
    markdown:
      "Explore the **Gallery** for curated portraits and the **Live Gallery** for interactive motion snapshots.",
  },
]

export const LIVE_PHOTO_NAMES = [
  "IMG_2081",
  "IMG_2085",
  "IMG_2090",
  "IMG_2114",
  "IMG_2123",
  "IMG_2136",
  "IMG_2143",
  "IMG_2149",
  "IMG_2154",
  "IMG_2168",
  "IMG_2177",
  "IMG_2180",
  "IMG_2181",
  "IMG_2186",
  "IMG_2189",
  "IMG_2191",
  "IMG_2192",
  "IMG_2195",
  "IMG_2215",
  "IMG_2236",
  "IMG_2243",
  "IMG_2246",
  "IMG_2259",
  "IMG_2267",
  "IMG_2268",
  "IMG_2274",
  "IMG_2300",
  "IMG_2304",
  "IMG_2326",
]
