import type { Metadata } from "next";
import Link from "next/link";
import { ExpandableImage } from "@/components/ExpandableImage";
import { PageIntro } from "@/components/PageIntro";
import { activities, recentEvents, upcoming, videos } from "@/lib/content";
import { VideoGrid } from "@/components/VideoCard";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Yearly Super Joey Foundation Philadelphia activities, including Serve with Love, tennis, a concert, the July 4th Charity Sale, and Father’s Day Team Building.",
};

export default function EventsPage() {
  const sortedVideos = [...videos].sort((a, b) => {
    const getYear = (value: string) => (value ? Number(value) : -1);
    return getYear(b.year) - getYear(a.year);
  });
  const fullWidthVideos = sortedVideos.filter((video) => !video.short);
  const shortVideos = sortedVideos.filter((video) => video.short);

  return (
    <>
      <PageIntro icon="activities" kicker="Activities" title="Five ways the Philadelphia chapter shows up.">
        <p>
          The yearly calendar is Serve with Love, the Charity Tennis Tournament,
          the Charity Concert, the July 4th Charity Sale, and Father’s Day Team
          Building. Our latest event appears first, followed by upcoming dates
          and videos from the chapter.
        </p>
      </PageIntro>

      <div className="mx-auto w-full max-w-6xl px-5 py-14">
        {recentEvents.length > 0 ? (
          <section>
            <h2 className="font-serif text-3xl text-navy">Recently completed</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {recentEvents.map((event) => (
                <li
                  key={`${event.title}-${event.when}`}
                  className="overflow-hidden rounded-3xl border border-line bg-card"
                >
                  {event.instagramPostId ? (
                    <div className="aspect-[9/16] bg-navy">
                      <iframe
                        className="h-full w-full border-0"
                        src={`https://www.instagram.com/p/${event.instagramPostId}/embed/`}
                        title={`${event.title} video from Super Joey Foundation HQ on Instagram`}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  <div className="p-6">
                    <p className="text-sm font-semibold text-gold-deep">{event.when}</p>
                    <h3 className="mt-2 font-serif text-2xl text-navy">{event.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-navy">{event.where}</p>
                    <p className="mt-3 leading-7 text-muted">{event.detail}</p>
                    {event.instagramPostId ? (
                      <div className="mt-4">
                        <a
                          className="font-semibold text-gold-deep underline decoration-ribbon underline-offset-4"
                          href={`https://www.instagram.com/p/${event.instagramPostId}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open post on Instagram
                        </a>
                        <p className="mt-2 text-sm text-muted">
                          Shared by Super Joey Foundation HQ.
                        </p>
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className={recentEvents.length > 0 ? "mt-14" : undefined}>
          <h2 className="font-serif text-3xl text-navy">Upcoming</h2>
          {upcoming.length === 0 ? (
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
              No upcoming date is posted yet. When an activity has a place and a
              day, it will be listed here. Until then, the Join page is the way
              to hear about volunteer spots.
            </p>
          ) : (
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {upcoming.map((event) => (
                <li key={`${event.title}-${event.when}`} className="overflow-hidden rounded-3xl border border-line bg-card">
                  {event.photo ? (
                    <figure className="overflow-hidden border-b border-line bg-[#edf3f8]">
                      <ExpandableImage
                        src={event.photo}
                        alt={`${event.title} event`}
                        title={event.title}
                        imageClassName="h-48 w-full object-cover"
                        buttonClassName="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ribbon"
                      />
                    </figure>
                  ) : null}
                  <div className="p-6">
                    <p className="text-sm font-semibold text-gold-deep">{event.when}</p>
                    <h3 className="mt-2 font-serif text-2xl text-navy">{event.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-navy">{event.where}</p>
                    <p className="mt-3 leading-7 text-muted">{event.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-14">
          <h2 className="font-serif text-3xl text-navy">Yearly activities</h2>
          <ul className="mt-6 grid gap-6">
            {activities.map((activity) => (
              <li key={activity.slug} className="overflow-hidden rounded-3xl border border-line bg-card shadow-[0_24px_50px_-36px_rgba(22,48,68,0.7)]">
                <div className="flex min-h-[320px] items-center justify-center bg-[#edf3f8] p-3 md:min-h-[420px] md:p-5">
                  <ExpandableImage
                    src={activity.photo}
                    alt={activity.title}
                    imageClassName="h-full w-full object-contain"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    {activity.cadence} · Date to be announced
                  </p>
                  <h3 className="mt-3 font-serif text-3xl text-navy md:text-4xl">{activity.title}</h3>
                  <p className="mt-3 max-w-3xl text-lg leading-8 text-muted">
                    {activity.summary}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-navy">{activity.invitation}</p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Link href={`/events/${activity.slug}`} className="font-semibold text-gold-deep">
                      Read more
                    </Link>
                    <Link href="/join" className="font-semibold text-navy">
                      Ask for a spot
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 rounded-3xl border border-[#bfdff3]/70 bg-[#eaf6ff] p-6 text-navy md:p-8">
          <h2 className="font-serif text-3xl text-navy">Can’t make a date?</h2>
          <p className="mt-3 max-w-2xl leading-7 text-navy/80">
            Schools, families, and local businesses can still help: host a
            drive, sponsor a tournament or concert, or send a group of
            volunteers. Tell the chapter what you can offer.
          </p>
          <Link
            href="/join"
            className="mt-5 inline-block rounded-full bg-ribbon px-5 py-3 font-semibold text-navy"
          >
            Offer help
          </Link>
        </section>

        <section id="videos" className="mt-14">
          <h2 className="font-serif text-3xl text-navy">Watch</h2>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">
            Serve with Love, Charity Tennis Tournament, Charity Concert, July
            4th Charity Sale, and Father’s Day Team Building, from{" "}
            <a
              className="underline decoration-ribbon underline-offset-4"
              href="https://www.youtube.com/@superjoeyfoundationphilade1967"
              target="_blank"
              rel="noopener noreferrer"
            >
              the chapter YouTube
            </a>
            .
          </p>
          <div className="mt-8 space-y-12">
            <div>
              <VideoGrid videos={shortVideos} />
            </div>
            <div>
              <VideoGrid videos={fullWidthVideos} />
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
