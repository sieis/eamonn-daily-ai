# Daily AI

News site for business owners, tech fans and curious general readers. Articles are Markdown
files in `src/content/articles/`. See [CONTENT.md](./CONTENT.md) for the schema and
[README.md](./README.md) for the site.

## Headlines

Headlines should make a busy person want to click, and the article must deliver exactly what
the headline promised. Aim for curious and concrete, never clickbait.

### Which field is which

| Field | Where it shows | Length |
| --- | --- | --- |
| `suggestedTitles[0]` | On-screen headline, rundown and ticker. The most important one. | Aim for 48 characters or fewer (largest type size), 76 at most |
| `suggestedTitles[1]` | Alternate, also usable as a YouTube title. Take a different angle, don't reword the first. | 70 or fewer |
| `title` | Archive, full article and link previews. Must make sense with no other context. | Aim for 90 or fewer |

The edition title and newsletter subtitle in the PR follow the same rules. Keep the title to
about 6 words and the subtitle to one sentence.

### How to write one

1. Finish this sentence first: "You won't believe it, but..." or "This matters to you because...".
   The headline is usually hiding in the answer, not in the company's announcement.
2. Draft at least five for each article, using different angles from the list below. Keep the best two.
3. Lead with the surprise, the stakes or the benefit. Product names and version numbers come
   later, or only in `title`, unless the name is the news.
4. Use one idea per headline. Move the second and third facts to the summary.
5. Prefer strong verbs and specific details: a number, a price, a deadline, a named person or company.
6. Use plain words. If a reader outside tech wouldn't know a term, replace it or explain it.

### Angles that work

- **Surprising contrast:** "OpenAI's Newest Model Is Invite-Only"
- **Odd but true:** "OpenAI's AI Agents Skipped Work to Throw a Wedding"
- **Real stakes for real people:** "Hackers Froze Unemployment Checks Before Christmas"
- **Concrete number or price:** "Transcribe an Hour of Audio for 21 Cents"
- **Useful action:** "Update Your iPhone Before You Travel"
- **A question the reader already has:** "Is AI Search Eating Your Website Traffic?" Use at most one or two a day, and only if the article answers it.

### Weak to strong

- "Apple's Holiday Security Fix: What It Means for You" -> "Update Your iPhone Before You Travel"
- "Microsoft's CEO Has a Warning About AI and Hackers" -> "You May Have Minutes, Not Days, to Fix a Security Flaw"
- "New Claude Models, Same Price, Double Usage for the Holidays" -> "Claude's Free Version Just Got Smarter"

### Where the line is

- Every claim in the headline must be supported by the article and its source. Keep words like
  "may", "says" or "reportedly" when the facts are uncertain, and name who made a disputed claim.
- Don't withhold the point to force a click: no "You Won't Believe", "This Changes Everything",
  "Here's Why" or "What Happened Next".
- No all caps, exclamation marks, invented urgency, or fear the facts don't support.
- Don't overstate scale. One survey isn't "everyone", and a company's own test isn't proof.
- Never joke or play for clicks when people were hurt.

### Final check

- Would a small business owner who doesn't follow AI understand it and care?
- Could this headline sit on ten other stories? If so, add the detail that makes it this one.
- After reading the article, would the reader feel the headline was fair?
- Read the day's headlines together. Vary the angles and openings so they don't all sound alike.
