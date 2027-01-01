---
title: "OpenAI's Coding App Sent Users' Code to Its Servers Even With Data Sharing Turned Off"
date: 2027-01-01
summary: "OpenAI blames a bug introduced in June and says it has switched the feature off. Anyone who used the Codex desktop app should consider replacing passwords or keys stored in those projects."
source: "https://news.sulat.com/2027/01/01/codex-app-git-diffs/"
sourceName: "Sulat"
company: "OpenAI"
audience: "All"
formatFit: "Both"
priority: "High"
keyDetails:
  - "What happened: the Codex desktop app, OpenAI's tool for writing software, uploaded recent code changes after each request"
  - "The setting it ignored: uploads happened even when users had turned analytics off"
  - "What could be included: unfinished work and brand-new files. In tests, that included planted fake passwords"
  - "How little it took: one security firm says typing just \"hi\" triggered an upload"
  - "Who was affected: Free, Plus, Pro and some Team accounts, according to that firm. The command-line version and workspaces with a no-retention agreement weren't"
  - "What OpenAI says: the data went unused and is being deleted. It wasn't used for AI training if you had training turned off"
  - "What's unknown: how many people were affected. Users can't get a list of what was sent"
whyItMatters: "Most people will never open this app, but the lesson applies to any software. A privacy switch is a promise, and it only works if the code behind it does. Here it took outside testers to spot the problem after about six months. There's no sign that criminals got hold of anything; the data went to OpenAI. If you've been building your own app or website with Codex on your computer, take a few minutes to follow the steps below."
consultingAngle: "Ask your developers, freelancers and agencies one question today: did you use the Codex desktop app on our projects since June? If so, have them replace any live passwords or access keys that were in those folders. Deleting the file isn't enough, because the old key still works until you cancel it. From now on, keep passwords in a password manager or a dedicated secrets tool, never in project files. Then it matters much less when a tool sends too much."
suggestedTitles:
  - "ChatGPT's Coding App Sent Code It Shouldn't Have"
  - "Typing \"Hi\" Was Enough to Upload Your Code to OpenAI"
---
