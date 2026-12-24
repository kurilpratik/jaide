import Image from "next/image";

const shadow = "shadow-[0_18px_40px_rgb(42_10_82/0.14)]";

function Piece({ file, alt, width, height, className = "" }: { file: string; alt: string; width: number; height: number; className?: string }) {
  return (
    <Image
      src={`/brand/stationery/jaide-${file}.webp`}
      alt={alt}
      width={width}
      height={height}
      sizes="(min-width: 768px) 32vw, 85vw"
      className={`h-auto w-full ${shadow} ${className}`}
    />
  );
}

/* The lanyard's clip hooks over the slot printed near the top of the card. */
function IdCard({ file, alt }: { file: string; alt: string }) {
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="100 64 60 96" aria-hidden className="relative z-10 -mb-[9%] w-[31%]">
        <path d="M110 64h40v34h-40z" fill="var(--color-ink)" />
        <path d="M106 96h48v14h-48z" fill="var(--color-muted)" />
        <path d="M130 110v12" stroke="#8b899b" strokeWidth="6" />
        <rect x="121" y="121" width="18" height="36" rx="9" fill="none" stroke="#c9c7d3" strokeWidth="4" />
      </svg>
      <Piece file={file} alt={alt} width={615} height={972} className="rounded-[7%/4.4%]" />
    </div>
  );
}

/* The column widths are chosen so the three stacks come out at the same height. */
export function Stationery() {
  return (
    <div data-reveal className="relative isolate overflow-hidden rounded-3xl bg-sand p-5 md:p-[5%]">
      <span aria-hidden className="absolute inset-0 -z-10 bg-cream [clip-path:polygon(50%_0,82%_0,70%_100%,38%_100%)]" />
      <div className="grid gap-5 md:grid-cols-[495fr_670fr_552fr] md:gap-[2%]">
        <Piece file="letterhead" alt="A4 letterhead with a pale J behind the letter and a slanted ink bar of contact details" width={1588} height={2246} />
        <div className="flex flex-col justify-between gap-5 md:gap-0">
          <Piece file="envelope-front" alt="Front of a DL envelope with an address window and a large gradient J" width={1664} height={832} />
          <Piece file="envelope-back" alt="Back of a DL envelope with a gradient flap and the return address" width={1664} height={832} />
        </div>
        <div className="flex flex-col justify-between gap-5 md:gap-0">
          <div className="grid grid-cols-2 gap-[5%]">
            <IdCard file="id-front" alt="Front of an ID card with a photo, name and role" />
            <IdCard file="id-back" alt="Back of an ID card with the return address" />
          </div>
          <div className="grid grid-cols-2 gap-[5%]">
            <Piece file="card-front" alt="Front of a business card with a name, role and contact details" width={1008} height={576} />
            <Piece file="card-back" alt="Back of a business card with the white Jaide logo on the gradient" width={1008} height={576} />
          </div>
        </div>
      </div>
    </div>
  );
}
