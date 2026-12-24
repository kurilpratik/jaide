import type { StaticImageData } from "next/image";
import laptopDesk from "../../public/blog/laptop-desk.webp";
import { ctaGradient } from "../slant-pair";

/* Demo posts. Edit, replace or add to them here: the blog page, the homepage section, the sitemap and
   the share images all read this list. Keep it newest first. */

type Section = {
  heading: string;
  /** A string is a paragraph, an array is a bulleted list. */
  body: (string | string[])[];
};

export type Post = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  /** YYYY-MM-DD */
  date: string;
  tone: keyof typeof tones;
  /** Fills the panel behind the title when the post is the homepage feature. Needs a calm, light area at
      the lower left for the text, and a light tone (peach or sand). */
  image?: StaticImageData;
  intro: string;
  sections: Section[];
};

/* Colours for a post's panel and page header. `og` repeats them for the share image, which cannot read Tailwind. */
export const tones = {
  ink: { fill: "bg-ink", title: "text-white", text: "text-white/85", og: { background: "#2a0a52", color: "#fff" } },
  terracotta: {
    fill: "bg-terracotta-600",
    title: "text-white selection:bg-white selection:text-terracotta-600",
    text: "text-white selection:bg-white selection:text-terracotta-600",
    og: { background: "#b5532b", color: "#fff" },
  },
  violet: {
    fill: ctaGradient,
    title: "text-white",
    text: "text-white",
    og: { background: "linear-gradient(to bottom,#21178a,#8e2bf0)", color: "#fff" },
  },
  sand: { fill: "bg-sand", title: "text-ink", text: "text-body", og: { background: "#efeddc", color: "#2a0a52" } },
  // The light end of the "Who we are" gradient. Vertical, like ctaGradient, so the two blocks of a panel match where they overlap.
  peach: {
    fill: "bg-[linear-gradient(to_bottom,#fbe9dc,var(--color-peach)_45%,#f0a26a)]",
    title: "text-ink",
    text: "text-ink",
    og: { background: "linear-gradient(to bottom,#fbe9dc,#ffd0a8 45%,#f0a26a)", color: "#2a0a52" },
  },
};

/** Who writes the posts. Shown on each post and given to Google as the author. */
export const author = {
  name: "Pratik Kuril",
  role: "CTO",
  bio: "CTO at Jaide Ecotech, a website, software and AI automation company in Lucknow.",
  linkedin: "https://www.linkedin.com/in/kurilpratik",
};

export const posts: Post[] = [
  {
    slug: "what-moves-the-price-of-a-website",
    title: "Website development cost in Lucknow",
    summary: "What a website costs at our Lucknow studio, and the four things that explain most of the gap between quotes.",
    topic: "Websites",
    date: "2026-12-14",
    tone: "peach",
    image: laptopDesk,
    intro:
      "Our website projects run from ₹40,000 to ₹5,00,000. That is a wide range, and the first question on most calls is where a particular site will land in it. The answer rarely depends on how the homepage looks.",
    sections: [
      {
        heading: "Page types, not page count",
        body: [
          "Fifty blog posts that share one layout are a single design job. Five pages that each need their own layout are five. When you list the pages you want, group the ones that could share a template. That grouping tells us more than the total.",
        ],
      },
      {
        heading: "What the site has to talk to",
        body: [
          "A contact form that sends an email is simple. A form that creates a lead in your CRM, notifies the right salesperson and sends a WhatsApp reply touches three other systems, and each one has to be connected, tested and handled when it is down.",
          "Before you ask for a quote, write down every tool the site needs to work with:",
          ["Payment gateway", "CRM or ERP", "Booking or inventory system", "WhatsApp, email and SMS", "Analytics and ad accounts"],
        ],
      },
      {
        heading: "Languages",
        body: [
          "A second language needs more than translated text. Hindi and English run to different lengths, so layouts must cope with both. Someone also has to keep the two versions in step after launch. If you expect to add a language later, say so early. Planning for it costs far less than retrofitting it.",
        ],
      },
      {
        heading: "The size of the catalogue",
        body: [
          "For a shop, the work is often in the products. Photos, variants, sizes, stock and tax rates all need to be clean before they go in. A small catalogue can be entered by hand. A large one needs an import, and an import is only as good as the spreadsheet behind it.",
        ],
      },
      {
        heading: "How to get a useful quote",
        body: [
          "Send a list of page types, a list of integrations, the languages you need and a rough product count. Add two or three sites you like and what you like about them. With that in hand, a fixed fee can be agreed before any work is billed.",
        ],
      },
    ],
  },
  {
    slug: "plan-a-whatsapp-bot-before-you-build-it",
    title: "Plan a WhatsApp bot before you build it",
    summary: "Start with the messages you already get, then decide when the bot should step aside for a person.",
    topic: "Automation",
    date: "2026-12-02",
    tone: "violet",
    intro:
      "A WhatsApp bot is easy to imagine and easy to get wrong. The good ones answer a short list of questions well and pass everything else to a person. You can plan most of that in an afternoon, using the chats already on your phone.",
    sections: [
      {
        heading: "Read your last hundred chats",
        body: [
          "Scroll back through recent enquiries and sort them by what the person wanted. You will probably see the same few requests again and again: price, location, availability, documents, order status. Those repeats are the bot's job. The rest belongs to your team.",
        ],
      },
      {
        heading: "Ask for as little as possible",
        body: [
          "Every question the bot asks is a chance for someone to stop replying. Work out the minimum your team needs to make a useful call back. For many businesses that is a name, the thing they are interested in and a good time to talk. The phone number is already there.",
        ],
      },
      {
        heading: "Decide when a person takes over",
        body: [
          "This is the part most plans leave out. Agree on it before anything is built:",
          [
            "Which requests always go to a person, such as complaints and refunds",
            "Who receives them during working hours",
            "What the customer is told when nobody is available",
            "How the person sees the conversation so far, so nobody has to repeat themselves",
          ],
        ],
      },
      {
        heading: "Budget for the platform too",
        body: [
          "WhatsApp charges businesses for some of the messages they send, and that bill is separate from the cost of building the bot. Messages you start, such as offers and reminders, need the most care here. Check the current rates before you plan a large campaign.",
        ],
      },
      {
        heading: "Start with one flow",
        body: [
          "Launch with the most common request and watch real conversations for a couple of weeks. You will learn how people phrase things, where they get stuck and which question to automate next.",
        ],
      },
    ],
  },
  {
    slug: "when-a-spreadsheet-stops-being-enough",
    title: "When a spreadsheet stops being enough",
    summary: "Spreadsheets are a fine first CRM. These are the signs that yours has started to cost you customers.",
    topic: "Software",
    date: "2026-11-18",
    tone: "terracotta",
    intro:
      "Plenty of healthy businesses run their sales from a spreadsheet. It is free, everyone knows how to use it and it bends to fit. Moving to a CRM too early only adds admin. Moving too late means leads go missing without anyone noticing.",
    sections: [
      {
        heading: "Signs you have outgrown it",
        body: [
          [
            "Two people call the same lead on the same day",
            "Nobody can say which leads are due a follow-up this week",
            "There is more than one copy of the file, and they disagree",
            "When someone leaves, their customer history leaves with them",
            "The monthly report takes a day to put together",
          ],
          "One of these is an annoyance. Three or more usually mean the spreadsheet is being asked to do a job it was not made for.",
        ],
      },
      {
        heading: "Write down your stages first",
        body: [
          "A CRM is a list of people and the stage each one has reached. If your team cannot agree on the stages, software will not settle it. Put them on paper: new enquiry, contacted, visited, quoted, won, lost. Then write one line on what has to happen for a lead to move from each stage to the next.",
        ],
      },
      {
        heading: "Ready-made or custom",
        body: [
          "If your stages look like the ones above, a ready-made CRM will probably fit. Custom software starts to make sense when your process has steps no standard tool understands, such as approvals across several branches, or when the CRM has to work closely with systems you already run.",
        ],
      },
      {
        heading: "Clean the data before it moves",
        body: [
          "Old spreadsheets carry duplicates, half-finished rows and phone numbers in five formats. Clean them before the move, and leave behind anything you would never act on. A new system full of old clutter loses the team's trust in the first week.",
        ],
      },
    ],
  },
  {
    slug: "what-to-settle-before-you-design-a-logo",
    title: "What to settle before you design a logo",
    summary: "A few decisions made early save rounds of redrawing later. None of them involve colour.",
    topic: "Branding",
    date: "2026-11-05",
    tone: "sand",
    intro:
      "Logo projects often stall on taste. One person likes the blue, another finds it cold, and the feedback goes in circles. It helps to agree on a few things before anyone opens a design file, so that there is something to judge the work against.",
    sections: [
      {
        heading: "Who has to recognise you",
        body: [
          "Pick the one group whose recognition matters most this year. A property investor, a parent choosing a school and a golfer reading a tournament poster notice different things. A mark that tries to speak to all of them tends to be remembered by none.",
        ],
      },
      {
        heading: "Where it will be seen",
        body: [
          "List the real places the logo will appear, starting with the smallest. For most businesses now that is a WhatsApp profile picture or a browser tab. If the design fails at that size, the version on the signboard will not rescue it.",
          ["WhatsApp and Instagram profile pictures", "Website header and browser tab", "Invoices and letterheads", "Signage, uniforms and vehicles"],
        ],
      },
      {
        heading: "Who decides",
        body: [
          "Name one person who has the final say, and collect everyone else's comments before that person responds. Five sets of feedback arriving separately will pull a design in five directions.",
        ],
      },
      {
        heading: "What stays",
        body: [
          "If you already have customers, they already recognise something: a colour, a name, a shape on the shopfront. Find out what it is before you replace it. Keeping one familiar element makes a new identity much easier to accept.",
        ],
      },
    ],
  },
  {
    slug: "who-holds-the-keys-to-your-website",
    title: "Who holds the keys to your website?",
    summary: "Domain, hosting, code and accounts can each belong to someone different. Check yours before you need them.",
    topic: "Websites",
    date: "2026-10-21",
    tone: "ink",
    intro:
      "Many businesses find out they do not control their own domain on the day they try to change agencies. Nobody meant any harm. Someone registered it in a hurry years ago, with their own email address, and everyone forgot.",
    sections: [
      {
        heading: "Four things to check",
        body: [
          [
            "Domain: whose name and email are on the registration, and when does it renew?",
            "Hosting: who can log in, and whose card pays for it?",
            "Code and content: do you have a copy, or the right to ask for one?",
            "Accounts: are you an owner of your Google Business Profile, analytics, ad accounts and social pages?",
          ],
          "The domain matters most. If you lose it, your website and your email can both stop working, and getting it back can be slow.",
        ],
      },
      {
        heading: "Owner, not just user",
        body: [
          "Most platforms separate owners from people with access. An agency needs access to do its work. The owner should be your business, through an email address the business controls and not one employee's personal account.",
        ],
      },
      {
        heading: "Put it in the proposal",
        body: [
          "Ownership is simplest to agree before work begins. Ask for a line that says who owns the finished work, the domain and the accounts at handover. If a supplier is vague about it, ask again before you sign.",
        ],
      },
      {
        heading: "Keep one list",
        body: [
          "Make a single document with every account, its owner, its renewal date and who to call about it. Leave passwords out and keep those in a password manager. Review the list once a year, and whenever someone who had access leaves.",
        ],
      },
    ],
  },
];

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const formatDate = (date: string) => dateFormat.format(new Date(date));

/** Reading time at about 200 words a minute. */
export function readingTime(post: Post) {
  const text = [post.intro, ...post.sections.flatMap((s) => [s.heading, ...s.body.flat()])].join(" ");
  return `${Math.max(1, Math.round(text.split(/\s+/).length / 200))} min read`;
}

export const sectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
