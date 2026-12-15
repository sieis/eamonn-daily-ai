---
title: "DeepSeek's Free-to-Download AI Model Can Now Use a Computer, at a Fraction of the Big Labs' Prices"
date: 2026-12-15
summary: "Chinese AI lab DeepSeek released DeepSeek-V4.1-Flash-1214 on December 14, with the model free to download under a permissive MIT license. The update adds 'computer use' (the AI can operate apps on a Mac or PC) and can run several tools at once. On DeepSeek's own tests it comes close to top US models on some tasks, while its API prices stay at cents per million words processed."
source: 'https://www.testingcatalog.com/deepseek-releases-v4-1-flash-1214-with-better-computer-use/'
sourceName: 'TestingCatalog'
company: 'Open Source'
audience: 'Enterprise'
formatFit: 'Long-form'
priority: 'Medium'
keyDetails:
  - "The release: DeepSeek-V4.1-Flash-1214 (named for its December 14 date) is live in DeepSeek's app, website and API. The model files are on Hugging Face and ModelScope under the MIT license, which lets businesses use and modify it commercially"
  - "New abilities: computer use (operating apps on screen; it requires macOS 14+ or Windows 11 and is off by default in DeepSeek's tools) and parallel tool calls, which let it do several lookups at once instead of waiting on each one. It can read very long documents, up to about 1 million tokens"
  - "Price: through DeepSeek's API, $0.15 per million input tokens and $0.60 per million output tokens off-peak, or double at peak hours, unchanged from before. That's a small fraction of what frontier models from OpenAI, Anthropic and Google charge"
  - "How good is it: on DeepSeek's self-reported benchmarks, it scores 83.3 on the OSWorld computer-use test (Claude Opus 5.5 leads at 87.2) and 61.1 on Terminal-Bench coding tasks (Opus 5.5: 66.4). It trails well behind on advanced science and math"
  - "Hardware: DeepSeek says it was trained on a mix of Nvidia chips and Huawei's Ascend 950DT accelerators, a sign Chinese labs are reducing their reliance on US hardware"
  - "Caveat: benchmark numbers come from DeepSeek itself and haven't been independently verified yet"
whyItMatters: "A year ago, an AI that could use a computer was something only the biggest US labs offered. Now a free-to-download model does a good version of it. That keeps pushing prices down for everyone, and it's part of why so many of the apps you use are quietly switching to cheaper models behind the scenes. For most people, the practical effect is AI features that get cheaper and more capable, though not always from a company you've heard of."
consultingAngle: "For businesses building their own AI workflows, DeepSeek is another reminder to test cheaper models before defaulting to the expensive ones. Tasks like sorting documents, extracting fields from invoices or summarizing long reports may work just as well at a tiny fraction of the cost. Handle the data question deliberately: using DeepSeek's own app or API sends your data to a Chinese company, which many businesses and regulated industries shouldn't do. Because the model is open-weight, you can run it through a US cloud provider or on your own servers instead, keeping data in-house. Ask any AI vendor or developer you work with which model they use, where it runs and who can see the data. And don't let an AI operate your computer unattended on sensitive systems, whichever model it is."
suggestedTitles:
  - "DeepSeek's Free AI Can Now Use Your Computer"
  - "The Cheap AI Model Catching Up to OpenAI and Anthropic"
---
