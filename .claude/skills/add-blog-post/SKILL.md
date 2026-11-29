---
name: add-blog-post
description: Add a new blog post to Unny's website. Use when Unny (or anyone) wants to publish, add, write up, or post something new to the blog, including pasted text, a Google Doc, an email, or notes plus photos.
---

# Add a blog post

Blog posts live in `content/posts/`, one HTML file per post. The file name is the post's web address:
`content/posts/my-trip.html` → `https://unnyverse.org/blog/my-trip/`.

## Steps

1. **Get the content.** Ask for anything missing:
   - Title
   - The text of the post (pasted text, a document, an email, or rough notes Unny wants turned into a post)
   - Date to show (default: today)
   - Tags (optional). Use `kidney` for anything about the kidney donation. Look at the tags on existing posts
     (`grep -h "^tags" content/posts/*.html | sort | uniq -c`) and reuse one when it fits instead of inventing a near-duplicate.
   - Photos (optional): file paths on this computer.

   If Unny gives rough notes, write the post in **his voice** (first person, warm, plain, direct; read two or three
   existing posts first to match the tone) and show him the draft before saving. If he gives finished text, keep his
   words: only fix obvious typos and add paragraph breaks and headings.

2. **Pick a slug** (the file name): lowercase words joined by hyphens, short, no dates, e.g. `triathlon-2027`.
   Make sure `content/posts/<slug>.html` doesn't already exist.

3. **Copy photos** into `public/images/blog/<slug>/` with simple lowercase names (`finish-line.jpg`).
   If a photo is larger than about 1600px wide or 500 KB, shrink it first so the site stays fast.
   You can do that with sharp, which Next.js already installs:
   `node -e "require('sharp')('IN.jpg').rotate().resize({width:1600,withoutEnlargement:true}).jpeg({quality:80}).toFile('OUT.jpg')"`

4. **Write the file** `content/posts/<slug>.html`:

   ```html
   ---
   title: "My post title"
   date: "2026-12-01"
   tags: ["kidney"]
   image: "/images/blog/<slug>/main-photo.jpg"
   excerpt: "One or two sentences shown on the blog list."
   ---

   <p>First paragraph…</p>

   <figure>
     <img src="/images/blog/<slug>/finish-line.jpg" alt="Short description of the photo">
     <figcaption>Optional caption</figcaption>
   </figure>

   <h2>A section heading</h2>
   <p>More text with a <a href="https://example.org">link</a>.</p>
   ```

   - `title` and `date` (YYYY-MM-DD) are required. `tags`, `image`, and `excerpt` are optional
     (without `image` the first photo in the post is used; without `excerpt` the list shows none).
   - Use plain HTML only: `p`, `h2`, `h3`, `ul`/`ol`/`li`, `a`, `strong`, `em`, `blockquote`, `figure`/`img`/`figcaption`.
     No `class` or `style` attributes; the site's stylesheet handles the look.
   - Every `img` needs a real `alt` description.
   - YouTube video: `<iframe src="https://www.youtube.com/embed/VIDEO_ID" title="Video title" allowfullscreen></iframe>`
   - Link to other pages on the site with paths like `/blog/other-post/` or `/events/`.

5. **Check it.** Run `npm run build`; it must finish without errors. Then start the preview (`npm run dev`) and open
   `http://localhost:3000/blog/<slug>/` to look at the post, and `/blog/` to see it at the top of the list.

6. **Publish.** Show Unny the post, and once he's happy, commit with a message like `Add blog post: <title>` and push.
   Vercel rebuilds and publishes the site automatically a minute or two after the push.
