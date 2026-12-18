import Image, { type StaticImageData } from "next/image";
import eastboundDesktop from "../public/work/eastbound-desktop.webp";
import eastboundMobile from "../public/work/eastbound-mobile.webp";
import eastboundAbout from "../public/work/eastbound-about.webp";
import eastboundDestinations from "../public/work/eastbound-destinations.webp";
import eastboundExperiences from "../public/work/eastbound-experiences.webp";
import nestoryCard from "../public/work/nestory-card.webp";
import nestoryListing from "../public/work/nestory-listing.webp";
import nestoryReach from "../public/work/nestory-reach.webp";
import nestoryWebsite from "../public/work/nestory-website.webp";
import sbacLawContact from "../public/work/sbaclaw-contact.webp";
import sbacLawDesktop from "../public/work/sbaclaw-desktop.webp";
import sbacLawHomePractice from "../public/work/sbaclaw-home-practice.webp";
import sbacLawMobile from "../public/work/sbaclaw-mobile.webp";
import sbacLawPublications from "../public/work/sbaclaw-publications.webp";
import someofriti from "../public/work/someofriti.webp";
import upOpenCampaign from "../public/work/upopen-campaign.webp";
import upOpenCard from "../public/work/upopen-card.webp";
import upOpenPrize from "../public/work/upopen-prize.webp";
import upOpenSignage from "../public/work/upopen-signage.webp";
import travwaysCard from "../public/work/travways-card.webp";
import travwaysConversation from "../public/work/travways-conversation.webp";
import travwaysFeeds from "../public/work/travways-feeds.webp";
import travwaysMilestone from "../public/work/travways-milestone.webp";
import someofritiAbout from "../public/work/someofriti-about.webp";
import someofritiCaseStudy from "../public/work/someofriti-case-study.webp";
import someofritiProjects from "../public/work/someofriti-projects.webp";
import trainingWorldDesktop from "../public/work/trainingworld-desktop.webp";
import trainingWorldMobile from "../public/work/trainingworld-mobile.webp";
import trainingWorldAbout from "../public/work/trainingworld-about.webp";
import trainingWorldGallery from "../public/work/trainingworld-gallery.webp";
import trainingWorldSpace from "../public/work/trainingworld-space.webp";

function SiteMedia({ name, desktop, mobile }: { name: string; desktop: StaticImageData; mobile: StaticImageData }) {
  return (
    <div className="relative h-full w-full bg-tile">
      <div className="absolute top-[12%] left-[8%] w-[70%] overflow-hidden rounded-lg bg-white shadow-xl shadow-ink/10 ring-1 ring-black/5">
        <div className="flex items-center gap-1 border-b border-black/5 bg-[#f3f2ec] px-2.5 py-1.5">
          <span className="size-1.5 rounded-full bg-[#ff5f57]" />
          <span className="size-1.5 rounded-full bg-[#febc2e]" />
          <span className="size-1.5 rounded-full bg-[#28c840]" />
        </div>
        <Image
          src={desktop}
          alt={`${name} website homepage`}
          sizes="(min-width: 1024px) 42vw, 62vw"
          className="block h-auto w-full"
        />
      </div>
      <div className="absolute right-[8%] bottom-[-8%] w-[24%] overflow-hidden rounded-[1.4rem] border-4 border-[#1a1a1a] bg-[#1a1a1a] shadow-xl shadow-ink/20">
        <Image
          src={mobile}
          alt={`${name} website on mobile`}
          sizes="(min-width: 1024px) 15vw, 22vw"
          className="block h-auto w-full rounded-[1.1rem]"
        />
      </div>
    </div>
  );
}

function NestoryMedia() {
  return (
    <Image
      src={nestoryCard}
      alt="Nestory Real Estate social posts and website on a phone"
      sizes="(min-width: 1024px) 62vw, 90vw"
      className="h-full w-full object-cover"
    />
  );
}

function EastboundMedia() {
  return <SiteMedia name="Eastbound Group" desktop={eastboundDesktop} mobile={eastboundMobile} />;
}

function TrainingWorldMedia() {
  return <SiteMedia name="Training World" desktop={trainingWorldDesktop} mobile={trainingWorldMobile} />;
}

function SbacLawMedia() {
  return <SiteMedia name="SBAC Law" desktop={sbacLawDesktop} mobile={sbacLawMobile} />;
}

function UpOpenMedia() {
  return (
    <Image
      src={upOpenCard}
      alt="UP Open Golf Tournament social posts on deep green"
      sizes="(min-width: 1024px) 62vw, 90vw"
      className="h-full w-full object-cover"
    />
  );
}

function TravwaysMedia() {
  return (
    <Image
      src={travwaysCard}
      alt="Travways Tours LinkedIn posts, with the founder's profile on a phone"
      sizes="(min-width: 1024px) 62vw, 90vw"
      className="h-full w-full object-cover"
    />
  );
}

function SomeofritiMedia() {
  return (
    <Image
      src={someofriti}
      alt="someofriti.com shown on desktop and mobile"
      sizes="(min-width: 1024px) 62vw, 90vw"
      className="h-full w-full object-cover"
    />
  );
}

export const workMedia: Record<string, () => React.JSX.Element> = {
  "SBAC Law": SbacLawMedia,
  "UP Open Golf Tournament": UpOpenMedia,
  "Travways Tours": TravwaysMedia,
  "Nestory Real Estate & Investment": NestoryMedia,
  someofriti: SomeofritiMedia,
  "Eastbound Group": EastboundMedia,
  "Training World": TrainingWorldMedia,
};

const workShots: Record<string, StaticImageData[]> = {
  "UP Open Golf Tournament": [upOpenCampaign, upOpenSignage, upOpenPrize],
  "Travways Tours": [travwaysConversation, travwaysMilestone, travwaysFeeds],
  "SBAC Law": [sbacLawHomePractice, sbacLawPublications, sbacLawContact],
  "Nestory Real Estate & Investment": [nestoryReach, nestoryWebsite, nestoryListing],
  someofriti: [someofritiProjects, someofritiCaseStudy, someofritiAbout],
  "Eastbound Group": [eastboundDestinations, eastboundAbout, eastboundExperiences],
  "Training World": [trainingWorldSpace, trainingWorldAbout, trainingWorldGallery],
};

/* Three sections of the project's site, cutting from one to the next over the tile while its
   parent `group` is hovered or keyboard-focused. Every hover starts from the first shot. Not shown on touch, where the images would never be seen. */
export function WorkShots({ client }: { client: string }) {
  const shots = workShots[client];
  if (!shots) return null;
  return (
    <span className="absolute inset-0 hidden opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block">
      {shots.map((shot, i) => (
        <Image
          key={shot.src}
          src={shot}
          alt=""
          fill
          sizes="(min-width: 1024px) 62vw, 90vw"
          style={{ "--shot": i } as React.CSSProperties}
          className="object-cover object-top group-hover:animate-work-shot group-focus-visible:animate-work-shot"
        />
      ))}
      {/* Keeps the tile's edge visible when a shot is white like the page. */}
      <span className="absolute inset-0 rounded-3xl ring-1 ring-ink/10 ring-inset" />
    </span>
  );
}
