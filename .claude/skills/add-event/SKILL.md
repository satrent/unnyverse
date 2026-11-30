---
name: add-event
description: Add, change, or remove an event on Unny's Events page (potlucks, triathlons, celebrations, talks). Use when Unny wants to announce or update an event.
---

# Add an event

All events are in one file: `content/events.json`. The Events page shows future events under "Upcoming"
and older ones under "Past events", automatically.

1. Ask for: title, date, start time, end time, location (address), and a description. Ask whether the address is
   OK to show publicly if it's someone's home.
2. Add an entry to the list in `content/events.json` (order doesn't matter):

   ```json
   {
     "slug": "holiday-potluck-2026",
     "title": "Holiday vegan potluck",
     "start": "2026-12-19T18:00",
     "end": "2026-12-19T21:00",
     "location": "123 Example St, Minneapolis, MN",
     "mapUrl": "https://maps.google.com/?q=123+Example+St+Minneapolis+MN",
     "html": "<p>Please bring a vegan dish to share…</p>"
   }
   ```

   - `slug`: lowercase-with-hyphens, unique. It becomes a link anchor: `/events/#holiday-potluck-2026`.
   - Times are Minneapolis local time, written `YYYY-MM-DDTHH:MM` (24-hour).
   - `end`, `location`, and `mapUrl` are optional. `html` uses the same simple HTML as blog posts.
   - Keep the file valid JSON: double quotes, commas between entries, and escape quotes inside `html` as `\"`.
   - **Events Unny is attending but not hosting**: add `"hostedBy": "Organization name"`. The page then shows
     "I'm attending · hosted by …" above the title and a teal date badge instead of pink. Write the
     description in Unny's voice as a guest ("I'm going to…"), not as the organizer.
   - `url` (optional): link to the event's own page. It shows as "Event details and tickets" (attending) or
     "More details" (hosting) under the description.
3. Run `npm run build` (must pass), preview `http://localhost:3000/events/`, then commit and push.

"Upcoming" vs "Past" is worked out when the site is built, so an event moves to "Past" at the next publish
after its date. Pushing any change, even a small one, refreshes it.
