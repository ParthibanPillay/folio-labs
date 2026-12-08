import type { ReactNode } from "react";
import { ContactDemo } from "@/app/contact-demo";
import { AboutBento } from "@/registry/about-bento";
import { Footer } from "@/registry/footer";
import { GithubActivity } from "@/registry/github-activity";
import { Navbar } from "@/registry/navbar";
import { AnimatedHero } from "@/registry/animated-hero";
import { ExperienceTimeline } from "@/registry/experience-timeline";
import { ProjectDialog } from "@/registry/project-dialog";
import { ProjectGrid } from "@/registry/project-grid";
import { ShineCard } from "@/registry/shine-card";
import { SkillsMarquee } from "@/registry/skills-marquee";

// fixed sample data, so server and browser render the same grid
const contributions = Array.from(
  { length: (Date.UTC(2026, 11, 9) - Date.UTC(2024, 0, 1)) / 86_400_000 },
  (_, i) => ({
    date: new Date(Date.UTC(2024, 0, 1 + i)).toISOString().slice(0, 10),
    count: Math.max(0, ((Math.imul((i + 1) ^ ((i + 1) << 7), 2654435761) >>> 11) % 17) - 7),
  }),
);

const githubSetup = `// lib/github.ts: run on the server only, with GITHUB_TOKEN in .env.local
export async function getContributions(login: string) {
  async function queryUser(query: string) {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: \`Bearer \${process.env.GITHUB_TOKEN}\` },
      body: JSON.stringify({ query, variables: { login } }),
      cache: "force-cache",
      next: { revalidate: 86400 }, // refresh once a day
    });
    const { data, errors } = await res.json();
    if (!data?.user) throw new Error(errors?.[0]?.message ?? "GitHub request failed");
    return data.user;
  }

  const { contributionsCollection } = await queryUser(
    "query($login: String!) { user(login: $login) { contributionsCollection { contributionYears } } }",
  );
  const fields = contributionsCollection.contributionYears.map(
    (y: number) =>
      \`y\${y}: contributionsCollection(from: "\${y}-01-01T00:00:00Z", to: "\${y}-12-31T23:59:59Z") { contributionCalendar { weeks { contributionDays { date contributionCount } } } }\`,
  );
  const user = await queryUser(\`query($login: String!) { user(login: $login) { \${fields.join(" ")} } }\`);

  type Week = { contributionDays: { date: string; contributionCount: number }[] };
  return Object.values(user as Record<string, { contributionCalendar: { weeks: Week[] } }>).flatMap((year) =>
    year.contributionCalendar.weeks.flatMap((week) =>
      week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount })),
    ),
  );
}

// in a server component
<GithubActivity data={await getContributions("your-username")} />`;

// one entry per registry.json item, keyed by name
export const demos: Record<string, { preview: ReactNode; props: [string, string, string][]; setup?: string; setupNote?: string }> = {
  navbar: {
    preview: (
      // translate-0 keeps the fixed navbar inside the preview box
      <div className="relative h-24 translate-0">
        <Navbar
          brand="jane.dev"
          links={[{ label: "Work", href: "#work" }, { label: "About", href: "#about" }]}
          activeHref="#work"
          hideOnScroll={false}
        />
      </div>
    ),
    setup: `import { ThemeProvider } from "next-themes";

// add suppressHydrationWarning to <html>
<ThemeProvider attribute="class">{children}</ThemeProvider>`,
    props: [
      ["brand", "ReactNode", "Name or logo linking to the home page."],
      ["links", "{ label, href }[]", "Navigation links."],
      ["activeHref", "string", "The href of the current link."],
      ["githubHref", "string", "Shows a GitHub link when set."],
      ["linkAs", "ElementType", 'Link component, such as Next.js Link. Defaults to "a".'],
      ["hideOnScroll", "boolean", "Defaults to true."],
      ["className", "string", "Extra classes for the header."],
    ],
  },
  "animated-hero": {
    preview: (
      <AnimatedHero
        as="h2"
        title="Hi, I build fast, accessible interfaces"
        subtitle="Frontend engineer working with React and TypeScript."
        actions={[
          { label: "View projects", href: "#projects" },
          { label: "Contact me", href: "#contact" },
        ]}
      />
    ),
    props: [
      ["title", "string", "Headline, animated word by word."],
      ["subtitle", "string", "Supporting line."],
      ["actions", "{ label, href }[]", "Links; the first is styled as primary."],
      ["as", '"h1" | "h2"', "Heading level. Defaults to h1."],
      ["className", "string", "Extra classes for the wrapper."],
    ],
  },
  "experience-timeline": {
    preview: (
      <ExperienceTimeline
        items={[
          { role: "Frontend Engineer", company: "Acme", period: "2025 – Present", description: "Own the design system and web performance." },
          { role: "Junior Developer", company: "Globex", period: "2023 – 2025", description: "Built customer dashboards in React." },
          { role: "Intern", company: "Initech", period: "2022" },
        ]}
      />
    ),
    props: [
      ["items", "{ role, company, period, description? }[]", "Entries, newest first."],
      ["className", "string", "Extra classes for the list."],
    ],
  },
  "skills-marquee": {
    preview: (
      <SkillsMarquee skills={["React", "TypeScript", "Next.js", "Tailwind CSS", "Motion", "Accessibility", "Testing"]} />
    ),
    props: [
      ["skills", "string[]", "Unique skill names."],
      ["duration", "number", "Seconds per loop. Defaults to 20."],
      ["className", "string", "Extra classes for the wrapper."],
    ],
  },
  "project-grid": {
    preview: (
      <ProjectGrid
        projects={[
          { title: "Weather Dashboard", description: "Forecasts from a public API.", tags: ["React", "API"] },
          { title: "Kanban Board", description: "Drag and drop task tracking.", tags: ["React"] },
          { title: "Notes App", description: "Works offline and syncs later.", tags: ["PWA"] },
          { title: "Transit Tracker", description: "Live arrival times on a map.", tags: ["API", "PWA"] },
        ]}
      />
    ),
    props: [
      ["projects", "{ title, description, tags, href? }[]", "Titles must be unique. Filters come from the tags."],
      ["className", "string", "Extra classes for the wrapper."],
    ],
  },
  "project-dialog": {
    preview: (
      <ProjectDialog title="Weather Dashboard">
        <p>Forecasts from a public API, with caching and clear loading and error states.</p>
      </ProjectDialog>
    ),
    props: [
      ["title", "string", "Dialog heading."],
      ["children", "ReactNode", "Dialog body."],
      ["triggerLabel", "string", 'Button text. Defaults to "View details".'],
      ["className", "string", "Extra classes for the panel."],
    ],
  },
  "contact-form": {
    preview: <ContactDemo />,
    props: [
      ["onSubmit", "(data: { name, email, message }) => void | Promise<void>", "Send the data here and throw on failure. Validate it again on your server. This demo sends nothing."],
      ["className", "string", "Extra classes for the form."],
    ],
  },
  "shine-card": {
    preview: (
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <ShineCard title="Weather Dashboard" description="Forecasts from a public API." image="/demo-thumbnail.svg" href="#weather" />
        <ShineCard title="Notes App" description="Works offline and syncs later." href="#notes" />
      </div>
    ),
    props: [
      ["title", "string", "Card heading."],
      ["description", "string", "One line; longer text is cut off with an ellipsis."],
      ["image", "string", "Thumbnail URL. Without it the card is text only."],
      ["imageDark", "string", "Thumbnail to use in dark mode."],
      ["imageAlt", "string", "Describe the picture if it adds information."],
      ["href", "string", "Makes the whole card a link."],
      ["linkAs", "ElementType", 'Link component, such as Next.js Link. Defaults to "a".'],
      ["className", "string", "Extra classes for the card."],
    ],
  },
  "about-bento": {
    preview: (
      <AboutBento
        bio="I build interfaces that stay fast and usable on any device."
        location="Lisbon, Portugal"
        timeZone="Europe/Lisbon"
        focus="Rebuilding a design system with accessible defaults."
      />
    ),
    props: [
      ["bio", "string", "Short introduction."],
      ["location", "string", "Shows a location tile when set."],
      ["timeZone", "string", 'IANA name such as "Europe/Lisbon". Shows the local time there.'],
      ["focus", "string", "What you are working on now."],
      ["className", "string", "Extra classes for the grid."],
    ],
  },
  footer: {
    preview: (
      <Footer
        note="© 2026 Jane Doe"
        links={[
          { label: "GitHub", href: "#github" },
          { label: "LinkedIn", href: "#linkedin" },
          { label: "Email", href: "#email" },
        ]}
      />
    ),
    props: [
      ["links", "{ label, href }[]", "Social or site links."],
      ["note", "string", "Copyright or sign-off line, including the year."],
      ["className", "string", "Extra classes for the footer."],
    ],
  },
  "github-activity": {
    preview: <GithubActivity data={contributions} />,
    setupNote: "Then load your contributions from GitHub. The token needs no extra scopes for public data:",
    setup: githubSetup,
    props: [
      ["data", "{ date, count }[]", 'One entry per day, with dates as "YYYY-MM-DD". Missing days count as zero. This demo uses made-up data.'],
      ["className", "string", "Extra classes for the card."],
    ],
  },
};
