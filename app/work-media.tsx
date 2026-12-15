import Image, { type StaticImageData } from "next/image";
import eastboundDesktop from "../public/work/eastbound-desktop.webp";
import eastboundMobile from "../public/work/eastbound-mobile.webp";
import nestoryDesktop from "../public/work/nestory-desktop.png";
import nestoryMobile from "../public/work/nestory-mobile.png";
import someofriti from "../public/work/someofriti.webp";
import travwaysDesktop from "../public/work/travways-desktop.webp";
import travwaysMobile from "../public/work/travways-mobile.webp";
import upopenDesktop from "../public/work/upopen-desktop.webp";
import upopenMobile from "../public/work/upopen-mobile.webp";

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
  return <SiteMedia name="Nestory Real Estate" desktop={nestoryDesktop} mobile={nestoryMobile} />;
}

function EastboundMedia() {
  return <SiteMedia name="Eastbound Group" desktop={eastboundDesktop} mobile={eastboundMobile} />;
}

function TravwaysMedia() {
  return <SiteMedia name="Travways Tours" desktop={travwaysDesktop} mobile={travwaysMobile} />;
}

function UpOpenMedia() {
  return <SiteMedia name="UP Open Golf Tournament" desktop={upopenDesktop} mobile={upopenMobile} />;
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
  "Nestory Real Estate & Investment": NestoryMedia,
  someofriti: SomeofritiMedia,
  "Eastbound Group": EastboundMedia,
  "Travways Tours": TravwaysMedia,
  "UP Open Golf Tournament": UpOpenMedia,
};
