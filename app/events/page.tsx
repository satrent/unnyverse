import type { Metadata } from "next";
import Link from "next/link";
import { getEvents, type SiteEvent } from "@/lib/content";

export const metadata: Metadata = { title: "Events" };

function when(e: SiteEvent) {
  const start = new Date(e.start);
  const day = start.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  const time = (d: Date) => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return e.end ? `${day}, ${time(start)} – ${time(new Date(e.end))}` : `${day}, ${time(start)}`;
}

function EventCard({ e }: { e: SiteEvent }) {
  const start = new Date(e.start);
  return (
    <li className={e.hostedBy ? "event attending" : "event"} id={e.slug}>
      <div className="event-date" aria-hidden="true">
        <span>{start.toLocaleDateString("en-US", { month: "short" })}</span>
        <strong>{start.getDate()}</strong>
      </div>
      <div>
        {e.hostedBy && <p className="event-label">I&rsquo;m attending · hosted by {e.hostedBy}</p>}
        <h2>{e.title}</h2>
        <p className="event-when">{when(e)}</p>
        {e.location && (
          <p className="event-where">
            {e.location}
            {e.mapUrl && (
              <>
                {" "}· <a href={e.mapUrl}>map</a>
              </>
            )}
          </p>
        )}
        <div className="prose" dangerouslySetInnerHTML={{ __html: e.html }} />
        {e.url && (
          <p>
            <a href={e.url}>{e.hostedBy ? "Event details and tickets" : "More details"}</a>
          </p>
        )}
      </div>
    </li>
  );
}

export default function EventsPage() {
  // "Upcoming" is decided when the site is built, so rebuild (redeploy) after adding events.
  const today = new Date().toISOString().slice(0, 10);
  const events = getEvents();
  const upcoming = events.filter((e) => (e.end ?? e.start).slice(0, 10) >= today).reverse();
  const past = events.filter((e) => (e.end ?? e.start).slice(0, 10) < today);

  return (
    <>
      <h1 className="page-title">Events</h1>
      <p className="lede">
        I like to connect! Showing up to one of my events is a great way to do that. I&rsquo;ve also listed events
        other people are hosting that I&rsquo;m going to, marked &ldquo;I&rsquo;m attending.&rdquo; Come say hi!
      </p>
      <h2 className="section-title">Upcoming</h2>
      {upcoming.length ? (
        <ul className="events">{upcoming.map((e) => <EventCard key={e.slug} e={e} />)}</ul>
      ) : (
        <p className="muted">
          Nothing scheduled right now. Join the <Link href="/mailing-list/">mailing list</Link> to hear about the next one.
        </p>
      )}
      {past.length > 0 && (
        <>
          <h2 className="section-title">Past events</h2>
          <ul className="events past">{past.map((e) => <EventCard key={e.slug} e={e} />)}</ul>
        </>
      )}
    </>
  );
}
