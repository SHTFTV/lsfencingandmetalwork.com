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
  "title": "Four-foot black chain-link fence in Abbotsford",
  "location": "Abbotsford, BC",
  "category": "Chain Link",
  "description": "See how LS Fencing fitted four-foot black chain link and a gate along a curved wall and mature hedge in an Abbotsford backyard. Explore four site photos.",
  "detailHeading": "How does a straight fence follow a curved backyard wall?",
  "details": [
    "Look at the top rail in the first photograph. From the hedge on the left it comes toward the camera, changes direction, crosses a gate and turns back toward the greenery on the right. The masonry edge below it makes a much smoother sweep. Those two lines tell the story of this four-foot black chain-link installation in Abbotsford, BC.",
    "The fence follows the curve in a series of short, straight runs. Each change of direction brings the mesh back toward the line of the wall. In the middle of that sequence a rectangular gate gives access through the fence. Farther along the lawn the same black finish carries on beside a tall hedge, where the geometry is much simpler.",
    "It is easy to miss the most interesting part of this yard from the lawn. At first glance the light grey strip looks like the outside edge of a patio. Walk around to the viewpoint in the third photograph and you can see the face of the wall and the lower ground beyond it. That second perspective changes how you read the entire installation."
  ],
  "blogSlug": "abbotsford-four-foot-black-chain-link-field-notes",
  "blogTitle": "How to get a chain-link fence quote in Abbotsford",
  "servicePath": "/chain-link-fencing",
  "serviceLabel": "Chain-link fencing",
  "shareImage": "/project-photos/abbotsford-four-foot-share.jpg",
  "photos": [
    {
      "title": "Gate across the lawn",
      "alt": "Four-foot black chain-link gate between short fence runs above a curved backyard wall in Abbotsford",
      "category": "Chain Link",
      "location": "Abbotsford, BC",
      "src": "/project-photos/abbotsford-four-foot-5080.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "The curve beside the hedge",
      "alt": "Black fence posts and short rail sections beside curved masonry caps and a hedge",
      "category": "Chain Link",
      "location": "Abbotsford, BC",
      "src": "/project-photos/abbotsford-four-foot-5082.jpg",
      "outcome": "Photo: LS Fencing & Metal Work"
    },
    {
      "title": "View from the opposite side",
      "alt": "Exposed face of the curved backyard wall visible through the mesh below a timber fence",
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
    "title": "Burke Mountain Secondary chain-link fencing",
    "location": "Burke Mountain Secondary, Coquitlam, BC",
    "category": "Chain Link",
    "description": "Six project photographs from Burke Mountain Secondary show black chain-link fencing beside a paved path, along elevated wall edges and around a hillside bend.",
    "detailHeading": "Two views of the same change in grade",
    "details": [
      "From the path, the top rail appears as a long line against the hillside. Viewed from below, the height of the exposed wall becomes clear. The photographs show why a single view from the upper path tells only part of the story.",
      "At the curved section, the mesh follows successive posts around the bend. Looking back in the opposite direction shows the corridor between the rock face and the fence. These are construction-stage photographs of the fencing work."
    ],
    "blogSlug": "burke-mountain-secondary-chain-link-field-notes",
    "blogTitle": "What should a project team include in a fencing enquiry?",
    "servicePath": "/chain-link-fencing",
    "serviceLabel": "Chain-link fencing",
    "shareImage": "/project-photos/burke-mountain-secondary-share.jpg",
    "photos": [
      {
        "title": "Path beside the wall",
        "alt": "Black chain link beside a paved path with a rock cut opposite",
        "category": "Chain Link",
        "location": "Burke Mountain Secondary, Coquitlam, BC",
        "src": "/project-photos/burke-mountain-secondary-5091.jpg",
        "outcome": "Photo: LS Fencing & Metal Work"
      },
      {
        "title": "View along the path",
        "alt": "Fence on a concrete edge overlooking the Burke Mountain Secondary site",
        "category": "Chain Link",
        "location": "Burke Mountain Secondary, Coquitlam, BC",
        "src": "/project-photos/burke-mountain-secondary-5090.jpg",
        "outcome": "Photo: LS Fencing & Metal Work"
      },
      {
        "title": "Upper edge",
        "alt": "Black mesh above the pale wall with street lights beyond",
        "category": "Chain Link",
        "location": "Burke Mountain Secondary, Coquitlam, BC",
        "src": "/project-photos/burke-mountain-secondary-5092.jpg",
        "outcome": "Photo: LS Fencing & Metal Work"
      },
      {
        "title": "Two elevations",
        "alt": "Fence lines at two levels above an exposed rock face",
        "category": "Chain Link",
        "location": "Burke Mountain Secondary, Coquitlam, BC",
        "src": "/project-photos/burke-mountain-secondary-5093.jpg",
        "outcome": "Photo: LS Fencing & Metal Work"
      },
      {
        "title": "Looking back",
        "alt": "Lower access track and fence along the top of the wall",
        "category": "Chain Link",
        "location": "Burke Mountain Secondary, Coquitlam, BC",
        "src": "/project-photos/burke-mountain-secondary-5094.jpg",
        "outcome": "Photo: LS Fencing & Metal Work"
      },
      {
        "title": "Hillside bend",
        "alt": "Black chain link curves along the hillside against the afternoon sun",
        "category": "Chain Link",
        "location": "Burke Mountain Secondary, Coquitlam, BC",
        "src": "/project-photos/burke-mountain-secondary-5098.jpg",
        "outcome": "Photo: LS Fencing & Metal Work"
      }
    ]
  }
];
export const FEATURED_PROJECTS = [...decemberProjects, ABBOTSFORD_FENCE, CHILLIWACK_HANDRAIL];
