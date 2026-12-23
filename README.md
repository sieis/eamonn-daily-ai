# Daily AI

A static Astro news site for reading and recording a daily AI briefing. The scheduled
task opens PRs that add Markdown files to `src/content/articles/`. Netlify builds and
deploys them.

## Recording with OBS

1. Open the homepage, a dated edition or any article. For a recording you want to
   revisit later, use a dated or article URL so the edition stays the same.
2. Capture a fullscreen browser at 100% zoom or add the page as an OBS Browser
   Source. Use a 16:9 viewport such as 1920 × 1080 or 1280 × 720. For a Browser
   Source, use OBS **Interact** to operate the page.
3. Add a 16:9 camera source above the page in OBS and align it with the upper-right
   **Face cam** frame. At 1920 × 1080 the frame is 624 × 351 at approximately
   (1254, 123). At 1280 × 720 it is 416 × 234 at approximately (836, 82).
   The site never requests camera access.
4. Select a rundown item or a moving headline, use the story controls, or press
   Left/Right to change stories. When a section tab has focus, Left/Right changes
   sections instead. Long notes and full articles scroll inside the left pane.
   Press Escape or use **Back to briefing** to close the full article.
5. Source links open in a new tab in a regular browser. Pause the ticker and
   activity bars with the pause button. They start paused for reduced motion.
   The clock shows browser-local time. The edition date follows the article data in UTC.

### Vertical (9:16) recording

Press **Vertical** in the header or the V key, or open any edition with `?view=vertical`.
The 9:16 frame fills the height at the right edge of the screen. The rest is a
dark teleprompter with the full script, which stays out of the shot.

1. Set the OBS canvas to 1080 × 1920 and capture the fullscreen browser. At
   1920 × 1080, crop 1312 px from the left and scale the result to fit the canvas.
2. Align a 16:9 camera with the **Face cam** frame. On the captured screen it is
   608 × 342 at approximately (1312, 369). On the 1080 × 1920 canvas it is
   1080 × 608 at approximately (0, 656).
3. Press Up/Down (or Page Up/Page Down on a clicker) to move through the script,
   or click a line. The frame shows the highlighted line. Left/Right changes
   stories, or choose a headline in the teleprompter's selector row. The script,
   caption and on-screen headline switch together. **A−** and **A+** resize the
   teleprompter text only.
4. The news ticker runs below the caption, showing all headlines from the edition
   starting with the selected story. **Motion** pauses both the artwork and
   the ticker.

A portrait window, such as a 1080 × 1920 Browser Source, shows the frame without
the teleprompter. Windows under 901 px wide or 520 px tall use the normal layout.

On phones and small windows the layout stacks for reading and hides the camera frame.

## Running locally

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve the built site locally
```

## Routes

| Page | Route | Content |
| --- | --- | --- |
| Home | `/` | Latest published edition |
| Day | `/days/YYYY-MM-DD/` | Briefing and rundown for that day |
| Article | `/articles/<slug>/` | Same broadcast layout, starting on the linked article |
| Archive | `/archive/` | Search stories, sources, companies and dates, or open a whole edition |
| About | `/about/` | Host introduction, video and consulting links |

Dated links with a story hash, such as `/days/YYYY-MM-DD/#<slug>`, still open the
specified story. The date arrows skip days without stories.

## Publishing and editing

See [CONTENT.md](./CONTENT.md) for the frontmatter schema and its mapping to
the AI News Tracker. The build validates each file. Articles with identical
timestamps are ordered by priority and then slug. The first suggested title is
the on-screen headline, falling back to the original title. **Full article**
always shows the original title, details and any Markdown body.

- `src/lib/briefing.ts` prepares editions and selects reusable topic illustrations
  from `public/art/`. These are generated editorial illustrations, not photographs
  documenting the reported events. No image service runs at build time.
- `src/components/Briefing.astro`, `Notes.astro`, `Ticker.astro` and
  `src/scripts/briefing.ts` handle the shared broadcast view.
- `src/components/Vertical.astro`, `src/scripts/vertical.ts` and
  `src/styles/vertical.css` handle the vertical recording view.
- `src/styles/global.css` and `src/styles/briefing.css` set the palette,
  typography, spacing and recording layout.
- `src/site.config.ts` holds author details, video ID, social links and CTA.
- `netlify.toml` uses Node 22, `npm run build` and the `dist` publish directory.
  Update the site URL in `astro.config.mjs` if the production domain changes.
