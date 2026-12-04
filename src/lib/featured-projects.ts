import type { GalleryItem } from "./gallery-items";

export type FeaturedProject = {
  slug: string;
  title: string;
  location: string;
  category: GalleryItem["category"];
  description: string;
  detailHeading: string;
  details: string[];
  blogSlug: string;
  blogTitle: string;
  servicePath: "/chain-link-fencing" | "/barrier-gates";
  serviceLabel: string;
  shareImage: string;
  photos: [GalleryItem, ...GalleryItem[]];
};

function projectPhotos(
  prefix: string,
  location: string,
  category: GalleryItem["category"],
  views: [[number, string, string], ...[number, string, string][]],
): FeaturedProject["photos"] {
  const makePhoto = ([id, title, alt]: [number, string, string]): GalleryItem => ({
    title,
    location,
    category,
    alt,
    src: `/project-photos/${prefix}-${id}.jpg`,
    outcome: "Photo: LS Fencing & Metal Work",
  });
  const [lead, ...rest] = views;
  return [makePhoto(lead), ...rest.map(makePhoto)];
}

export const ABBOTSFORD_FENCE: FeaturedProject = {
  slug: "abbotsford-black-chain-link-fence",
  title: "Six-foot black chain-link fence in Abbotsford",
  location: "Abbotsford, BC",
  category: "Chain Link",
  description:
    "An Abbotsford fence installation with black privacy slats behind mature evergreens and open black mesh along the treed and grassy sections of the site.",
  detailHeading: "Screened and open sections on one fence line",
  details: [
    "LS Fencing & Metal Work installed a six-foot black chain-link fence in Abbotsford. The photos show sections with black privacy slats and sections with open mesh. Both sections are black.",
    "Behind mature evergreens, the slatted fence screens views through the mesh. At the edges of the trees and grassy ground, the open mesh makes the boundary visible while preserving views through the fence. The gallery shows the two treatments from different positions along the perimeter.",
  ],
  blogSlug: "abbotsford-six-foot-black-chain-link-fence",
  blogTitle: "How to plan privacy slats and open mesh on one fence",
  servicePath: "/chain-link-fencing",
  serviceLabel: "Chain-link fencing services",
  shareImage: "/project-photos/abbotsford-black-chain-link-share.jpg",
  photos: projectPhotos("abbotsford-black-chain-link", "Abbotsford, BC", "Chain Link", [
    [
      5774,
      "Black chain link with privacy slats",
      "Black chain-link fence with privacy slats behind tall evergreens in Abbotsford",
    ],
    [
      5771,
      "Screened section behind evergreens",
      "Black chain-link fence with privacy inserts beside evergreens and a gravel path",
    ],
    [
      5772,
      "A second view of the screened fence",
      "Black chain link with privacy slats beneath overhanging evergreen branches",
    ],
    [
      5773,
      "Screened fence along the tree line",
      "Black chain-link privacy fence running through a shaded tree line",
    ],
    [
      5775,
      "Open mesh along the trees",
      "Open black chain-link mesh beneath evergreen branches in Abbotsford",
    ],
    [
      5776,
      "Open fence through the treed section",
      "Close view of open black chain-link mesh and posts along a tree line",
    ],
    [
      5777,
      "Open mesh beside the grass",
      "Open black chain-link perimeter fence beside a grassy section in Abbotsford",
    ],
  ]),
};

export const CHILLIWACK_HANDRAIL: FeaturedProject = {
  slug: "chilliwack-mmcd-handrail",
  title: "MMCD handrail installation in Chilliwack",
  location: "Chilliwack, BC",
  category: "Railings",
  description:
    "A completed Chilliwack handrail installation with three horizontal rails following a curved row of concrete blocks beside a roadway.",
  detailHeading: "A three-rail installation following a curve",
  details: [
    "LS Fencing & Metal Work completed this project in Chilliwack and identified the work as an MMCD handrail installation. The wide photo shows three continuous rows of horizontal metal tubing following the curve of the concrete blocks along the roadway.",
    "The close view shows the rail’s supports and changes in direction where the concrete line curves. Behind the railing, the open design leaves the adjacent field visible. Both photos show the same installation from different vantage points.",
  ],
  blogSlug: "chilliwack-mmcd-handrail-installation",
  blogTitle: "What to include in a curved handrail request",
  servicePath: "/barrier-gates",
  serviceLabel: "Barrier gates and handrails",
  shareImage: "/project-photos/chilliwack-mmcd-handrail-share.jpg",
  photos: projectPhotos("chilliwack-mmcd-handrail", "Chilliwack, BC", "Railings", [
    [
      5011,
      "Three-rail roadside handrail",
      "Three horizontal rails across a curved row of concrete blocks beside a road in Chilliwack",
    ],
    [
      5012,
      "Closer view of the handrail curve",
      "Three metal rails curving over a row of concrete blocks beside a Chilliwack field",
    ],
  ]),
};

export const FEATURED_PROJECTS = [ABBOTSFORD_FENCE, CHILLIWACK_HANDRAIL];
