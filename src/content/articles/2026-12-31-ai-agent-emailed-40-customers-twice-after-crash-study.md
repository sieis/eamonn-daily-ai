---
title: "In a Test, an AI Agent Crashed, Restarted and Emailed All 40 Customers Again"
date: 2026-12-31
summary: "Researchers interrupted 15 AI coding assistants in the middle of a job. Many lost track of what they had already done, and some did it again. In one test with made-up customers, an AI sent 40 invoices twice."
source: "https://arxiv.org/abs/2612.46686"
sourceName: "arXiv"
company: "Industry/Other"
audience: "SMB"
formatFit: "Both"
priority: "High"
keyDetails:
  - "What happened: Claude Code crashed while emailing 40 simulated invoices. Its record of the job was lost, so after restarting it emailed everyone again"
  - "How often: that failure showed up in 2 of 45 runs. The researchers forced the crashes, so this isn't a real-world error rate"
  - "Not just one product: across 15 tools, the record of what happened was wrong or incomplete in 144 of 226 interruption tests"
  - "Why it happens: the tool may report that a task failed or was canceled when it actually finished or is still running"
  - "The fix is simple: tell the AI the result is unknown and that it should check first. With that and better record keeping, repeats fell from 203 of 315 runs to 11 of 314"
  - "Keep in mind: this is a new paper that hasn't been peer reviewed, and it tested coding tools, not everyday chatbots"
whyItMatters: "You've probably clicked \"Pay\" twice because a page froze. AI assistants can make the same mistake, and they won't always notice. That matters more as they start sending messages, booking trips and buying things for us. If an AI stops partway through a job, don't just say \"try again.\" Check your sent mail, bank account or calendar first to see what already went through."
consultingAngle: "Before you let AI send invoices, emails or payments, ask one question: what happens if it stops halfway? Have it check a list of what's already done before each step, and mark each item as it goes. Use systems that reject duplicates, such as unique invoice numbers. Then test it: run a small batch with fake customers, stop it in the middle and restart it. Add this line to your instructions: \"If you're interrupted, check what was completed before repeating anything.\""
suggestedTitles:
  - "In a Test, an AI Emailed 40 Customers Twice"
  - "What Happens When Your AI Assistant Stops Halfway?"
---
