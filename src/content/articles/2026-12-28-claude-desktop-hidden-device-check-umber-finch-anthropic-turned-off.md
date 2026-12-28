---
title: "Claude's Desktop App Had a Hidden Check That Inspected Some Users' Computers"
date: 2026-12-28
summary: "Outside developers found an encrypted tool in Claude's desktop app that could collect details about a user's computer. Anthropic says it was a test to catch people reselling accounts, that it didn't read chats, and that it's now off."
source: "https://news.sulat.com/2026/12/28/claude-desktop-device-check/"
sourceName: "Sulat"
company: "Anthropic"
audience: "All"
formatFit: "Both"
priority: "High"
keyDetails:
  - "What it is: a file called \"Umber Finch\" that could be switched on from Anthropic's servers after you signed in"
  - "What it could check: hardware and device IDs, time zone, network settings and security software. It also counted key presses and clicks in the Claude window over five seconds, but not which keys"
  - "Anthropic's answer: Addy Osmani of the Claude Code team called it \"a test on some Claude Desktop accounts\" to catch \"account farms\" and people who resell access"
  - "What's not shown: the developers' own test run produced 136 data points, but nobody has shown that all of them were sent. One captured request asked for 26"
  - "What Anthropic hasn't said: how many people were in the test, what was collected or how long it's kept"
  - "It could return: Osmani says Anthropic will share more if the check becomes a permanent part of its abuse prevention"
whyItMatters: "Many apps check your device to stop fraud, and banks do it all the time. The complaint here is that outsiders had to find this one, and Anthropic's privacy policy doesn't mention details like keyboard activity or antivirus software. There's no evidence it read chats, files or passwords. If it still bothers you, use Claude in a web browser, where a site can see far less about your computer than an installed app can."
consultingAngle: "Make a list of the AI apps installed on work computers, not just the ones you pay for. For each one, ask the vendor in writing what it collects from the device, how long it's kept and whether you can turn it off. If you use Claude's desktop app, ask Anthropic whether your accounts were in this test. If you handle sensitive client data, consider browser-only access until you have an answer you're comfortable with."
suggestedTitles:
  - "Claude's App Quietly Checked Some Users' PCs"
  - "What Claude's Desktop App Could See on Your PC, and What It Couldn't"
---
