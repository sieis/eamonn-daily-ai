---
title: "Alibaba Releases Its First Free Qwen4 Model, Small Enough to Run on a Well-Equipped Mac"
date: 2026-12-05
summary: "Three weeks after launching its paid Qwen4-Max, Alibaba released Qwen4-35B-A3B on December 4: a free, downloadable model that reads text, images and video and can handle around a million tokens of material at once. It arrives as Chinese AI labs account for 73% of the traffic on OpenRouter, a popular service developers use to pick between AI models, and as Amazon and Nvidia push their own free models to compete."
source: 'https://huggingface.co/blog/qwen4'
sourceName: 'Hugging Face'
company: 'Open Source'
audience: 'SMB'
formatFit: 'Short-form'
priority: 'Medium'
keyDetails:
  - "What it is: the first open-weight model in Alibaba's Qwen4 family, released December 4 under the Apache 2.0 license, which allows free commercial use. Alibaba promised smaller open Qwen4 models when it launched Qwen4-Max in November but gave no date"
  - "How it's built: about 35 billion parameters in total, but only around 3 billion are used for each word it writes. That's why it can run fast on ordinary hardware. A 'parameter' is roughly one of the model's internal settings, and fewer active ones means less computing power needed"
  - "What it can do: read text, images and video, work through long tasks step by step, write code, and take in about 1 million tokens (several long books' worth) in one go. You can turn its 'thinking' up or down to trade speed for care"
  - "Where it runs: Hugging Face's post highlights Apple Silicon Macs and says it works on day one with common free tools, including Ollama and LM Studio. Memory needs weren't published. Earlier Qwen models of similar size needed roughly 24GB of memory, so plan on a higher-end Mac or PC"
  - "How good it is: Hugging Face says it's comparable to the much larger Qwen3.8 Flash Next and better on some tasks. Those are the publisher's claims. Independent testing is still coming in"
  - "The bigger trend: CNBC reports Chinese labs made up 73% of tokens processed on OpenRouter in the week to December 3, versus 19% for U.S. labs. Analysts caution that this measures developer use, not overall business adoption"
whyItMatters: "Free AI models keep getting better and smaller. A year or two ago, something this capable needed a data center. Now it can run on a desktop in a back office, with no monthly fee and no data leaving the building. That puts real pressure on AI prices across the board, which is good news for anyone paying for AI tools."
consultingAngle: "For most small businesses, the paid apps from OpenAI, Anthropic, Google and Microsoft are still the easier choice. A downloadable model makes sense in narrower cases: sensitive documents you don't want sent to the cloud (client files, medical or legal records), high-volume repetitive jobs where per-use fees add up, or offices with patchy internet. If that sounds like you, test it on a spare Mac with Ollama or LM Studio against a real task, like summarizing last month's customer emails. Two cautions: check with your industry's rules or clients before using a Chinese-developed model, even one that runs entirely offline, and remember that 'free' still means someone has to set it up and keep it updated."
suggestedTitles:
  - "A Free AI Model That Runs on Your Mac Just Got Better"
  - "Why Free Chinese AI Models Are Winning Developers"
---
