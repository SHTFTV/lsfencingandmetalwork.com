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

const decemberProjects: FeaturedProject[] = [
  {
  "slug": "abbotsford-four-foot-black-chain-link",
  "title": "Four-foot residential black chain-link fencing in Abbotsford",
  "location": "Abbotsford, BC",
  "category": "Chain Link",
  "description": "Four photos of a four-foot black chain-link fence at an Abbotsford home show the backyard gate, the lawn and the long stretch of fencing beside the hedge.",
  "detailHeading": "A backyard gate and a fence beside the hedge",
  "details": [
    "LS Fencing & Metal Work installed four-foot black chain-link fencing at a home in Abbotsford, BC. A framed gate opens a route through the fence at the lawn. On the long side of the yard, the black mesh runs beside a tall evergreen hedge.",
    "From the grass, you can see the lane and trees through the gate. Look along the hedge and the view changes. Green branches fill the spaces between the wires, making the top rail the easiest part of the fence to follow.",
    "The four photographs below show the gate from the lawn, the space between the fence and the hedge, a look back toward the wood fence and the long side of the yard. Four feet describes the height of the fencing. The gate opening would need its own measurement."
  ],
  "blogSlug": "abbotsford-four-foot-black-chain-link-field-notes",
  "blogTitle": "Abbotsford black chain-link fencing costs and backyard quotes",
  "servicePath": "/chain-link-fencing",
  "serviceLabel": "Chain-link fencing",
  "shareImage": "/project-photos/abbotsford-four-foot-share.jpg",
  "photos": [
    {
      "title": "Backyard gate",
      "alt": "Black chain-link gate viewed across the lawn between hedges at an Abbotsford home",
      "category": "Chain Link",
      "location": "Abbotsford, BC",
      "src": "/project-photos/abbotsford-four-foot-5080.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Beside the hedge",
      "alt": "Narrow strip of grass between the black fence posts and the evergreen hedge",
      "category": "Chain Link",
      "location": "Abbotsford, BC",
      "src": "/project-photos/abbotsford-four-foot-5082.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Looking back toward the wood fence",
      "alt": "Black mesh and gate frame with a lattice-topped wood fence in the background",
      "category": "Chain Link",
      "location": "Abbotsford, BC",
      "src": "/project-photos/abbotsford-four-foot-5083.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Along the hedge",
      "alt": "Long black top rail and mesh beside a dense green hedge",
      "category": "Chain Link",
      "location": "Abbotsford, BC",
      "src": "/project-photos/abbotsford-four-foot-5084.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    }
  ]
},
  {
  "slug": "burke-mountain-secondary-chain-link",
  "title": "School fencing at Burke Mountain Secondary in Coquitlam",
  "location": "Burke Mountain Secondary, Coquitlam, BC",
  "category": "Chain Link",
  "description": "LS Fencing & Metal Work’s school fencing project in Coquitlam includes black chain link along a walkway and above the rock cuts at Burke Mountain Secondary.",
  "detailHeading": "School fencing contractor in Coquitlam, BC",
  "details": [
    "At Burke Mountain Secondary in Coquitlam, LS Fencing & Metal Work installed black chain-link fencing across several elevations. The first two construction photos follow a paved walkway. A rock cut borders one side of the path and black mesh runs along the concrete edge on the other.",
    "The next two photographs look up from below. The dark rails stand out against the sky above the exposed rock. In the wider view you can pick out two separate fence lines at different elevations.",
    "The fifth photograph gives a sense of the distance between the lower track and the higher roadside fence. In the final close-up, the posts change direction around the hillside. Follow the line of the mesh past the nearest post to see where the fence turns.",
    "For a school fencing estimate, identify each run by its location on the site plan. A school facilities team can label the walkway, the upper roadside section and the hillside bend individually. That makes it possible to review a change to one section without confusing it with the work on another level."
  ],
  "blogSlug": "burke-mountain-secondary-chain-link-field-notes",
  "blogTitle": "School fencing tenders in BC • A Coquitlam contractor’s guide",
  "servicePath": "/chain-link-fencing",
  "serviceLabel": "Chain-link fencing",
  "shareImage": "/project-photos/burke-mountain-secondary-share.jpg",
  "photos": [
    {
      "title": "Beside the paved walkway",
      "alt": "Black chain-link fencing beside a paved walkway opposite a rock cut at Burke Mountain Secondary",
      "category": "Chain Link",
      "location": "Burke Mountain Secondary, Coquitlam, BC",
      "src": "/project-photos/burke-mountain-secondary-5091.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Along the concrete edge",
      "alt": "Black mesh running along the edge of the path at the school construction site",
      "category": "Chain Link",
      "location": "Burke Mountain Secondary, Coquitlam, BC",
      "src": "/project-photos/burke-mountain-secondary-5090.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Above the rock cut",
      "alt": "Black fence above exposed rock with streetlights in the distance",
      "category": "Chain Link",
      "location": "Burke Mountain Secondary, Coquitlam, BC",
      "src": "/project-photos/burke-mountain-secondary-5092.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Two elevations",
      "alt": "Two black fence lines at different heights on the Coquitlam hillside",
      "category": "Chain Link",
      "location": "Burke Mountain Secondary, Coquitlam, BC",
      "src": "/project-photos/burke-mountain-secondary-5093.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Lower track",
      "alt": "Unpaved track with fencing beside it and another run higher up by the road",
      "category": "Chain Link",
      "location": "Burke Mountain Secondary, Coquitlam, BC",
      "src": "/project-photos/burke-mountain-secondary-5094.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "Hillside bend",
      "alt": "Close view of black chain-link mesh turning around the hillside",
      "category": "Chain Link",
      "location": "Burke Mountain Secondary, Coquitlam, BC",
      "src": "/project-photos/burke-mountain-secondary-5098.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    }
  ]
}
];
export const FEATURED_PROJECTS = [...decemberProjects, ABBOTSFORD_FENCE, CHILLIWACK_HANDRAIL];
