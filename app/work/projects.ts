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
import nestoryHero from "../../public/work/nestory-hero.webp";
import nestoryListing from "../../public/work/nestory-listing.webp";
import nestoryReach from "../../public/work/nestory-reach.webp";
import nestoryTrust from "../../public/work/nestory-trust.webp";
import nestoryWebsite from "../../public/work/nestory-website.webp";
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
import upOpenBeyond from "../../public/work/upopen-beyond.webp";
import upOpenBrochure from "../../public/work/upopen-brochure.webp";
import upOpenCampaign from "../../public/work/upopen-campaign.webp";
import upOpenHero from "../../public/work/upopen-hero.webp";
import upOpenInvitation from "../../public/work/upopen-invitation.webp";
import upOpenPrize from "../../public/work/upopen-prize.webp";
import upOpenSignage from "../../public/work/upopen-signage.webp";
import upOpenMobile from "../../public/work/upopen-mobile.webp";
import upOpenWebsite from "../../public/work/upopen-website.webp";
import travwaysConversation from "../../public/work/travways-conversation.webp";
import travwaysExperience from "../../public/work/travways-experience.webp";
import travwaysFeeds from "../../public/work/travways-feeds.webp";
import travwaysIncentive from "../../public/work/travways-incentive.webp";
import travwaysMice from "../../public/work/travways-mice.webp";
import travwaysMilestone from "../../public/work/travways-milestone.webp";
import travwaysMobile from "../../public/work/travways-mobile.webp";
import travwaysWall from "../../public/work/travways-wall.webp";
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
  /** What we did, for the page title in search results: "SBAC Law: Law firm website design". */
  service: string;
  client: string;
  location: string;
  statement: string;
  /** Background of the subhero, taken from the client's own site. */
  color: string;
  dark: boolean;
  desktop: StaticImageData;
  /** Shown on a phone over the desktop image. Leave out for work that has no phone view. */
  mobile?: StaticImageData;
  shots: Shot[];
  /** What the work lives on, as in "the Travways LinkedIn page". Defaults to "website". */
  medium?: string;
  /** Label for the link to the live work. Defaults to "Open the website". */
  linkLabel?: string;
  desktopAlt?: string;
  mobileAlt?: string;
};

// Keyed by the slug in content.ts, which holds the description, tags and link.
const pages: Record<string, ProjectPage> = {
  "up-open-golf": {
    name: "UP Open Golf",
    service: "Golf tournament branding and website",
    client: "UP Open Golf Tournament",
    location: "Lucknow, India",
    statement: "Championship greens and Lucknow's heritage, carried across every poster, post and standee.",
    color: "#12321f",
    dark: true,
    desktop: upOpenHero,
    mobile: upOpenMobile,
    desktopAlt: "UP Open Golf Tournament posters on a cream background",
    mobileAlt: "The upopengolf.com homepage on a phone",
    shots: [
      {
        image: upOpenWebsite,
        title: "Website",
        body: "upopengolf.com carries the same green and gold, with packages, teams, results and a gallery for the Lucknow edition.",
        wide: true,
      },
      {
        image: upOpenCampaign,
        title: "Social campaign",
        body: "Square posts that pair the course with Lucknow's monuments, each ending on the dates and venue.",
        wide: true,
      },
      {
        image: upOpenPrize,
        title: "Prize money",
        body: "Ten prizes, the format of play and the dinner, set out on one watercolour poster.",
      },
      {
        image: upOpenInvitation,
        title: "Prize night invitation",
        body: "An invitation to the prize distribution, naming the chief guests and the club's office bearers.",
      },
      {
        image: upOpenSignage,
        title: "Venue signage",
        body: "A 14 by 2 ft banner and two 10 by 2 ft standees for the club, carrying every partner's logo.",
        wide: true,
      },
      {
        image: upOpenBrochure,
        title: "Event brochure",
        body: "Packages, excursions and contacts for visiting golfers on one sheet.",
      },
      {
        image: upOpenBeyond,
        title: "Beyond the 18th hole",
        body: "The weekend sold as golf, hospitality, networking and culture together.",
      },
    ],
  },
  "sbac-law": {
    name: "SBAC Law",
    service: "Law firm website design",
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
  travways: {
    name: "Travways Tours",
    service: "LinkedIn brand management",
    client: "Travways Tours",
    location: "India",
    statement: "Posts that start conversations with the people who plan corporate travel.",
    color: "#0f2f75",
    dark: true,
    desktop: travwaysWall,
    mobile: travwaysMobile,
    medium: "LinkedIn page",
    linkLabel: "View on LinkedIn",
    desktopAlt: "A wall of Travways Tours LinkedIn posts",
    mobileAlt: "Gaurav Arora's LinkedIn activity on a phone",
    shots: [
      {
        image: travwaysConversation,
        title: "Conversation starters",
        body: "Posts that ask planners a question, from choosing a sales kickoff format to who still runs the dealer meet in-house.",
        wide: true,
      },
      {
        image: travwaysMilestone,
        title: "Proof in numbers",
        body: "A milestone post that puts the company's track record and a client's words on one dark, event-lit card.",
      },
      {
        image: travwaysExperience,
        title: "Since 2007",
        body: "Years in business and travellers handled, turned into the reason to get the details right.",
      },
      {
        image: travwaysFeeds,
        title: "One design, two feeds",
        body: "Each design is made for LinkedIn first, and also runs on the Travways Instagram.",
        wide: true,
      },
      {
        image: travwaysIncentive,
        title: "Incentive tours",
        body: "Venues and conference halls set together to sell travel as a reward.",
      },
      {
        image: travwaysMice,
        title: "Integrated MICE",
        body: "Meetings, incentives, conferences and events presented as one service with one partner.",
      },
    ],
  },
  someofriti: {
    name: "someofriti",
    service: "Designer portfolio website",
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
    service: "Travel company website design",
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
    service: "Real estate website and social media",
    client: "Nestory Real Estate & Investment",
    location: "India",
    statement: "A property website that puts the paperwork before the price, and social posts that bring buyers and sellers to it.",
    color: "#2b211b",
    dark: true,
    desktop: nestoryHero,
    mobile: nestoryMobile,
    desktopAlt: "Nestory Real Estate Instagram posts on a dark brown background",
    mobileAlt: "The thenestoryrealestate.com homepage on a phone",
    shots: [
      {
        image: nestoryWebsite,
        title: "Website",
        body: "thenestoryrealestate.com in charcoal and gold, with property categories, RERA checks and separate enquiries for buyers and sellers.",
        wide: true,
      },
      {
        image: nestoryReach,
        title: "Seller and buyer campaigns",
        body: "Boosted posts asking Lucknow owners to list with Nestory, viewed 117K and 59.4K times.",
        wide: true,
      },
      {
        image: nestoryListing,
        title: "Property listing",
        body: "A plot near Sushant Golf City with its location, area and asking price on one post, viewed 51.2K times.",
      },
      {
        image: nestoryTrust,
        title: "Brand posts",
        body: "Posts on verified opportunities, personal advice and transparent guidance keep the feed about trust as well as listings.",
      },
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
    service: "Fitness studio website design",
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
