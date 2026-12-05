import Link from "next/link";
import {
  activities,
  facts,
  joeyStory,
  leaders,
  site,
  survivalNote,
  upcoming,
  videos,
  waysToHelp,
} from "@/lib/content";
import { VideoGrid } from "@/components/VideoCard";
import { SiteIcon, type SiteIconName } from "@/components/SiteIcon";
import { ExpandableImage } from "@/components/ExpandableImage";

const cardTones = ["bg-sun", "bg-coral", "bg-sky"];
const activityIcons: Partial<Record<string, SiteIconName>> = {
  "serve-for-love": "serve",
  "charity-tennis-tournament": "tennis",
  "charity-concert": "concert",
  "july-4th-charity-sale": "sale",
  "fathers-day-team-building": "team",
} as const;

export default function HomePage() {
  const sortedVideos = [...videos].sort((a, b) => {
    const getYear = (value: string) => (value ? Number(value) : -1);
    return getYear(b.year) - getYear(a.year);
  });
  const featuredVideos = [
    videos.find((video) => video.id === "iUKbZ0YTmCs"),
    videos.find(
      (video) => video.title === "2026 The 6th Annual Super Joey Charity Tennis Tournament",
    ),
    videos.find(
      (video) => video.title === "2022 Meal of Love",
    ),
    videos.find(
      (video) => video.title === "2024 Super Joey July 4th Charity Sale",
    ),
  ].filter((video): video is (typeof videos)[number] => Boolean(video));

  return (
    <>
      <section className="overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-5 pb-4 pt-0 md:grid-cols-2 md:gap-6 md:pb-8 md:pt-0">
          <div>
            <p className="flex items-center text-xs font-bold uppercase tracking-[0.16em] text-navy">
              <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-ribbon" />
              Philadelphia chapter
            </p>
            <h1 className="mt-2 font-serif text-[clamp(2.8rem,5.4vw,5.2rem)] leading-[0.86] tracking-[-0.045em] text-gold">
              Kindness is a Choice.
              <span className="mt-1 block text-[0.72em] italic text-ribbon">Philadelphia Cares.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-navy/80">
              Student volunteers in Philadelphia show up for children and
              families facing cancer, through service, sport, music, and
              community days.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                href="/join"
                className="inline-flex min-h-12 items-center border border-navy bg-sky px-5 font-bold text-navy shadow-[4px_4px_0_#f22e32] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#f22e32]"
              >
                Join the chapter
              </Link>
              <Link href="/events" className="font-bold text-navy underline decoration-ribbon underline-offset-4">
                See how to help
              </Link>
            </div>
          </div>

          <div className="relative grid min-h-[300px] place-items-center md:min-h-[360px]">
            <figure className="relative z-10 flex w-[min(72vw,430px)] rotate-2 items-center justify-center overflow-hidden rounded-full border border-navy/20 bg-card p-4 shadow-[12px_16px_0_#171a2b14]">
              <ExpandableImage
                src="/photo/SuperJoeyHomeIconNew.png"
                alt="Super Joey"
                imageClassName="mx-auto aspect-square w-full max-w-[560px] rounded-full object-contain"
                buttonClassName="block w-full cursor-zoom-in rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ribbon"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy md:col-span-3">
              How you can show up
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.92] tracking-[-0.04em] text-navy md:col-span-6">
              Make a difference <span className="italic text-ribbon">in Philadelphia.</span>
            </h2>
            <p className="text-navy/80 md:col-span-3">
              Come for an afternoon, bring a skill, or help fund the work. There
              is a place for students, families, and schools.
            </p>
          </div>
          <ol className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-3">
            {waysToHelp.map((way, index) => (
              <li key={way.href} className="h-full">
                <Link
                  href={way.href}
                  className={`flex h-full min-h-80 flex-col border border-navy p-6 transition hover:-translate-y-1 hover:shadow-[7px_8px_0_#171a2b] ${cardTones[index]}`}
                >
                  <span className="self-end text-xs font-bold tracking-[0.14em]">
                    0{index + 1}
                  </span>
                  <span className="mt-10 flex h-16 w-16 items-center justify-center rounded-full border border-navy bg-white/40">
                    {index === 0 ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 stroke-[2.4] text-ribbon">
                        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : index === 1 ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 fill-none stroke-[2.4] text-ribbon">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 fill-current text-ribbon">
                        <path d="M12 20.2c-.3 0-.6-.1-.8-.3l-6.8-6.5C2.7 11.7 2 10.5 2 9.2 2 6.8 3.8 5 6.2 5c1.8 0 3.2 1 4 2.1C10.9 6 12.3 5 14.1 5 16.5 5 18.3 6.8 18.3 9.2c0 1.3-.7 2.5-2.5 4.2l-6.8 6.5c-.2.2-.5.3-.8.3Z"/>
                      </svg>
                    )}
                  </span>
                  <span className="mt-8 font-serif text-3xl leading-none text-navy">
                    {way.title}
                  </span>
                  <span className="mt-3 leading-7 text-navy/80">{way.text}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.92] tracking-[-0.04em] text-navy">
              One Child.
              <span className="mt-1 block italic text-ribbon">A Legacy of Hope.</span>
            </h2>
            <figure className="mt-6 aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_50px_-36px_rgba(22,48,68,0.7)]">
              <ExpandableImage
                src="/photo/SuperJoey-serverforlove.jpg"
                alt="Volunteers serving families at a community meal"
                title="Serve with Love at Ronald McDonald House"
                imageClassName="h-full w-full object-cover"
              />
            </figure>
          </div>
          <div className="space-y-4 text-lg leading-8 md:col-span-7">
            {joeyStory.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <a
                className="font-bold text-navy underline decoration-ribbon underline-offset-4"
                href={site.aboutUrl}
              >
                Read Joey’s story on the national site
              </a>
            </p>
            <p>
              <Link
                className="font-bold text-navy underline decoration-ribbon underline-offset-4"
                href="/about"
              >
                About the Philadelphia chapter
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <h2 className="max-w-3xl font-serif text-[clamp(2.6rem,4.5vw,4rem)] leading-[0.95] tracking-[-0.04em] text-navy">
          Childhood cancer is rare.{" "}
          <span className="italic text-ribbon">The weight on a family is not.</span>
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {facts.map((fact) => (
            <li key={fact.value} className="border border-navy bg-card p-6">
              <p className="font-serif text-5xl tracking-[-0.04em] text-ribbon">{fact.value}</p>
              <p className="mt-3 leading-7 text-navy/80">{fact.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl leading-7 text-muted">{survivalNote}</p>
        <p className="mt-3">
          <a
            className="font-bold underline decoration-ribbon underline-offset-4"
            href={site.factSheetUrl}
          >
            National Cancer Institute fact sheet
          </a>
        </p>
      </section>

      <section className="bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-5xl tracking-[-0.04em] text-navy">
              <span className="inline-flex items-center gap-3">
                <SiteIcon name="activities" className="h-8 w-8 md:h-10 md:w-10" />
                The Philadelphia year
              </span>
            </h2>
            <Link href="/events" className="font-bold underline decoration-ribbon underline-offset-4">
              All activities
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {activities.map((activity) => (
              <li key={activity.slug} className="border border-navy bg-paper p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-deep">
                  {upcoming.length === 0 ? "Date to be announced" : activity.cadence}
                </p>
                <h3 className="mt-3 flex items-center gap-3 font-serif text-3xl text-navy">
                  <SiteIcon
                    name={activityIcons[activity.slug] ?? "activities"}
                    className="h-6 w-6"
                  />
                  {activity.title}
                </h3>
                <p className="mt-2 text-navy/75">{activity.invitation}</p>
                <Link href={`/events/${activity.slug}`} className="mt-5 inline-block font-bold">
                  Read more
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="inline-flex items-center gap-3 font-serif text-5xl tracking-[-0.04em] text-navy">
            <SiteIcon name="highlights" className="h-8 w-8" />
            Highlights
          </h2>
          <Link href="/events#videos" className="font-bold underline decoration-ribbon underline-offset-4">
            All videos
          </Link>
        </div>
        <div className="mt-8">
          <VideoGrid videos={featuredVideos} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <h2 className="inline-flex items-center gap-3 font-serif text-5xl tracking-[-0.04em] text-navy">
          <SiteIcon name="leadership" className="h-8 w-8" />
          Leadership
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {leaders
            .filter((leader) => leader.role === "Co-President")
            .map((leader) => (
              <li key={leader.name} className="flex min-w-0 items-center gap-4 border border-navy bg-card p-5 sm:p-6">
                {leader.photo ? (
                  <ExpandableImage
                    src={leader.photo}
                    alt={leader.photoAlt ?? `${leader.name} portrait`}
                    imageClassName="h-20 w-20 rounded-2xl border border-navy/10 bg-white object-contain p-1 sm:h-28 sm:w-28"
                    buttonClassName="shrink-0 cursor-zoom-in rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ribbon"
                  />
                ) : (
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center bg-sun font-serif text-xl text-navy">
                    {leader.initials}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl text-navy [overflow-wrap:anywhere] sm:text-3xl">{leader.name}</h3>
                  <p className="font-bold text-gold-deep [overflow-wrap:anywhere]">{leader.role}</p>
                  <p className="text-sm text-muted [overflow-wrap:anywhere]">{leader.school}</p>
                </div>
              </li>
            ))}
        </ul>
        <Link href="/leadership" className="mt-6 inline-block font-bold underline decoration-ribbon underline-offset-4">
          Meet the leadership team
        </Link>
      </section>

      <section className="border-t border-[#bfdff3]/70 bg-[#eaf6ff] text-navy">
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 overflow-hidden px-5 py-16 md:grid-cols-2 md:items-center">
          <div
            className="pointer-events-none absolute -right-24 -top-24 hidden h-80 w-80 rounded-full border-[48px] border-ribbon md:block"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ribbon">
              Foundation
            </p>
            <p className="mt-3 font-serif text-base text-navy">
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </p>
            <a className="mt-4 inline-block font-bold underline decoration-ribbon underline-offset-4" href={site.nationalUrl}>
              National website
            </a>
          </div>
          <p className="relative z-10 max-w-lg font-serif text-3xl leading-tight text-navy md:justify-self-end md:pr-12 md:text-right md:text-4xl">
            No child should fight cancer alone.
          </p>
        </div>
      </section>
    </>
  );
}
