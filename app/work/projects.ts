import type { StaticImageData } from "next/image";
import { caseStudies } from "../content";
import eastboundDestinations from "../../public/work/eastbound-destinations.webp";
import eastboundExperiences from "../../public/work/eastbound-experiences.webp";
import eastboundHome from "../../public/work/eastbound-home.webp";
import eastboundIndia from "../../public/work/eastbound-india.webp";
import eastboundMobile from "../../public/work/eastbound-mobile.webp";
import eastboundServices from "../../public/work/eastbound-services.webp";
import nestoryAbout from "../../public/work/nestory-about.webp";
import nestoryCategories from "../../public/work/nestory-categories.webp";
import nestoryContact from "../../public/work/nestory-contact.webp";
import nestoryDesktop from "../../public/work/nestory-desktop.png";
import nestoryMobile from "../../public/work/nestory-mobile.png";
import nestoryServices from "../../public/work/nestory-services.webp";
import nestoryVerify from "../../public/work/nestory-verify.webp";
import sbacLawContact from "../../public/work/sbaclaw-contact.webp";
import sbacLawHome from "../../public/work/sbaclaw-home.webp";
import sbacLawHomePractice from "../../public/work/sbaclaw-home-practice.webp";
import sbacLawMobile from "../../public/work/sbaclaw-mobile.webp";
import sbacLawPracticeList from "../../public/work/sbaclaw-practice-list.webp";
import sbacLawPublications from "../../public/work/sbaclaw-publications.webp";
import sbacLawTeam from "../../public/work/sbaclaw-team.webp";
import someofritiAbout from "../../public/work/someofriti-about.webp";
import someofritiCaseStudy from "../../public/work/someofriti-case-study.webp";
import someofritiHome from "../../public/work/someofriti-home.webp";
import someofritiMobile from "../../public/work/someofriti-mobile.webp";
import someofritiNatureMorte from "../../public/work/someofriti-nature-morte.webp";
import someofritiPlaytime from "../../public/work/someofriti-playtime.webp";
import trainingWorldCoach from "../../public/work/trainingworld-coach.webp";
import trainingWorldDesktop from "../../public/work/trainingworld-desktop.webp";
import trainingWorldExercises from "../../public/work/trainingworld-exercises.webp";
import trainingWorldMobile from "../../public/work/trainingworld-mobile.webp";
import trainingWorldSpace from "../../public/work/trainingworld-space.webp";
import trainingWorldWho from "../../public/work/trainingworld-who.webp";

type Shot = {
  image: StaticImageData;
  title: string;
  body: string;
  /** Takes the full row on desktop. Other shots sit two to a row, so keep them in pairs. */
  wide?: boolean;
};

type ProjectPage = {
  /** Short name for the headline. */
  name: string;
  client: string;
  location: string;
  statement: string;
  /** Background of the subhero, taken from the client's own site. */
  color: string;
  dark: boolean;
  desktop: StaticImageData;
  mobile: StaticImageData;
  shots: Shot[];
};

// Keyed by the slug in content.ts, which holds the description, tags and link.
const pages: Record<string, ProjectPage> = {
  "sbac-law": {
    name: "SBAC Law",
    client: "SBAC Law",
    location: "New Delhi, India",
    statement: "A law firm that chooses its words carefully, on a website that does the same.",
    color: "#061c23",
    dark: true,
    desktop: sbacLawHome,
    mobile: sbacLawMobile,
    shots: [
      {
        image: sbacLawHomePractice,
        title: "Practice areas on the homepage",
        body: "Three colour-coded cards that open on hover to say what the firm does in each.",
        wide: true,
      },
      {
        image: sbacLawPracticeList,
        title: "Practice areas",
        body: "Five numbered areas that open in place to show the firm’s experience in each.",
      },
      {
        image: sbacLawTeam,
        title: "Team",
        body: "Portraits set in a grid, each leading to the lawyer’s full profile.",
      },
      {
        image: sbacLawPublications,
        title: "Publications",
        body: "Articles by the firm’s lawyers, each with its author, date and the paper it ran in.",
        wide: true,
      },
      {
        image: sbacLawContact,
        title: "Connect",
        body: "A map to the office in Neeti Bagh sits beside a short enquiry form.",
        wide: true,
      },
    ],
  },
  someofriti: {
    name: "someofriti",
    client: "Riti Wig",
    location: "New Delhi, India",
    statement: "A black page, so the work brings all the colour.",
    color: "#d9000d",
    dark: true,
    desktop: someofritiHome,
    mobile: someofritiMobile,
    shots: [
      {
        image: someofritiPlaytime,
        title: "Playtime",
        body: "A pattern maker visitors can play with, changing its colours, shapes and motion.",
        wide: true,
      },
      {
        image: someofritiCaseStudy,
        title: "Case studies",
        body: "Client and type of work come first, then the artwork runs edge to edge.",
      },
      {
        image: someofritiNatureMorte,
        title: "Nature Morte",
        body: "The same layout holds exhibition graphics as comfortably as packaging.",
      },
      {
        image: someofritiAbout,
        title: "About",
        body: "The red star from the logo steps out to introduce the designer.",
        wide: true,
      },
    ],
  },
  "eastbound-group": {
    name: "Eastbound Group",
    client: "Eastbound Group",
    location: "Gurgaon, India",
    statement: "Every destination, experience and service, laid out for the travel trade.",
    color: "#112338",
    dark: true,
    desktop: eastboundHome,
    mobile: eastboundMobile,
    shots: [
      {
        image: eastboundIndia,
        title: "Where we travel",
        body: "One tab per country, each with a photograph and a way into the full destination.",
        wide: true,
      },
      {
        image: eastboundDestinations,
        title: "Destinations",
        body: "What each country suits, listed beside a single large image.",
      },
      {
        image: eastboundExperiences,
        title: "Experiences",
        body: "Signature journeys read as chapters, with an index that follows along.",
      },
      {
        image: eastboundServices,
        title: "Services",
        body: "Six services on one card, each with its own enquiry link.",
        wide: true,
      },
    ],
  },
  nestory: {
    name: "Nestory",
    client: "Nestory Real Estate & Investment",
    location: "India",
    statement: "A property website that puts the paperwork before the price.",
    color: "#2b211b",
    dark: true,
    desktop: nestoryDesktop,
    mobile: nestoryMobile,
    shots: [
      {
        image: nestoryAbout,
        title: "About",
        body: "Plain advice in plain words, next to a floor plan drawn in the brand’s gold line.",
      },
      {
        image: nestoryCategories,
        title: "Property categories",
        body: "Six kinds of property, each with its own line illustration.",
      },
      {
        image: nestoryVerify,
        title: "RERA and verification",
        body: "Steps for checking a registration, warning signs of fraud and a checklist to work through.",
        wide: true,
      },
      {
        image: nestoryServices,
        title: "Services",
        body: "Five advisory services, each with what is included.",
      },
      {
        image: nestoryContact,
        title: "Enquiries",
        body: "One form with separate tabs for buyers and sellers.",
      },
    ],
  },
  "training-world": {
    name: "Training World",
    client: "Training World",
    location: "New Delhi, India",
    statement: "No mirrors, no loud music, no crowd. The website is just as direct.",
    color: "#e9e1d7",
    dark: false,
    desktop: trainingWorldDesktop,
    mobile: trainingWorldMobile,
    shots: [
      {
        image: trainingWorldExercises,
        title: "Exercises and training",
        body: "The movements people will practise, shown as a wall of photographs.",
        wide: true,
      },
      {
        image: trainingWorldWho,
        title: "Who needs us",
        body: "A page for anyone unsure whether the studio is for them.",
      },
      {
        image: trainingWorldCoach,
        title: "The coach",
        body: "Founder Richard Paiva introduces himself and his sporting background.",
      },
      {
        image: trainingWorldSpace,
        title: "The space",
        body: "The training floor sets the mood before the practical details.",
        wide: true,
      },
    ],
  },
};

export const projects = caseStudies.items.map((item) => ({ ...item, ...pages[item.slug] }));
