---
title: "1Password Says a Fake Job Interview Led to Its Breach, and It's Retiring Its Linux Work Laptops in Response"
date: 2026-12-21
summary: "Password manager 1Password published the cause of its November breach: a developer was contacted on LinkedIn by a fake recruiter and ran a malicious 'coding exercise' on a personal computer. Attackers used that to reach the developer's work laptop, steal source code and customer names and emails, and run their own code in production for 24 minutes. 1Password says encrypted password vaults were not accessed."
source: 'https://www.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662'
sourceName: 'The Register'
company: 'Industry/Other'
audience: 'All'
formatFit: 'Both'
priority: 'High'
keyDetails:
  - "How it started: on November 14, a 1Password developer approached by a fake LinkedIn recruiter for a 'backend engineering role at a major European fintech' ran the recruiter's coding test on a personal computer. The test was malware"
  - "How it spread: the attacker used an existing remote connection from the personal computer to reach the developer's work laptop, which was missing some required security tools, and stole the developer's GitHub login token"
  - "What the attacker did: downloaded private source code starting November 17, and on November 19 got their own code running in 1Password's live service for 24 minutes before it was rolled back. A gap in the release process let code be deployed without the usual review"
  - "What was taken: customer names, email addresses and account details, plus tokens used in some account recovery and invitation emails, from the US environment only. 1Password hasn't said how many customers were affected"
  - "What wasn't: 1Password says there's no evidence encrypted password vaults were accessed, and the stolen data isn't enough on its own to get into an account. CrowdStrike is independently checking its findings"
  - "What's changing: 1Password is retiring corporate Linux laptops, technically blocking remote connections into work devices, tightening release controls, and making recovery codes 10 letters and numbers instead of 6 digits"
whyItMatters: "This is a story about people, not just technology. The attacker didn't break 1Password's encryption. They sent a convincing job offer to one employee, and that employee ran a test file at home. That's a trick security researchers link to North Korean hacking groups, though 1Password hasn't named anyone. If a security company can be caught this way, anyone can. If you're a 1Password customer, your passwords should be safe, but expect more phishing emails that look like they come from 1Password, because attackers now have customer names and emails."
consultingAngle: "Fake recruiter scams are now one of the most common ways attackers get into companies, and they target the people you'd least expect: engineers, IT staff and finance teams. Take three lessons from 1Password. First, separate personal and work devices: a work laptop should never accept remote connections from a home computer. Second, tell your team plainly that real employers don't ask you to download and run code or files as part of an interview, and that anyone who gets such a request should report it. Third, check your 'back doors': 1Password's code review was solid, but a side path let code be deployed without it. Ask your IT provider where your own shortcuts are. If you use 1Password, now is a good time to turn on two-factor authentication everywhere and remind staff to be suspicious of 'account recovery' emails."
suggestedTitles:
  - "A Fake Job Offer Hacked 1Password. Could It Happen to You?"
  - "The 1Password Breach Started With a LinkedIn Message"
---
