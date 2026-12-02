---
title: "Amazon Releases Ergo, a Free AI Model Businesses Can Download and Run Themselves, and New Rules to Keep AI Agents in Line"
date: 2026-12-02
summary: "At re:Invent on December 1, Amazon launched Ergo, an open-weights AI model built for coding and multi-step agent work. Anyone can download it free and use it commercially, or rent it through Amazon Bedrock for $1 per million input tokens. Amazon also previewed Greenlight, a service that turns plain-English business rules into hard limits AI agents can't override."
source: 'https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/'
sourceName: 'GeekWire'
company: 'Open Source'
audience: 'Enterprise'
formatFit: 'Long-form'
priority: 'High'
keyDetails:
  - "What Ergo is: a very large model (1.1 trillion parameters, per The New Stack) designed for software engineering and agents that carry out multi-step tasks. Weights are free on Hugging Face under Amazon's license, which allows changing it and using it in commercial products"
  - "Price if you rent it: $1 per million input tokens and $3 per million output tokens on Amazon Bedrock. AWS's Peter DeSantis said that isn't an introductory price"
  - "Speed: more than 400 output tokens per second on Amazon's Trainium3 chips, and up to 2,200 on its new Trainium3SR system (limited preview). It runs on other hardware, but not as fast"
  - "Benchmarks are Amazon's own: it says Ergo ranks first among U.S. open-weights models on seven coding tests and beats the previous generation of OpenAI and Anthropic closed models, but trails their newest ones"
  - "Why Amazon did it: AWS's Matt Wood said there isn't a competitive U.S.-based open-weights model today. Most leading open models come from Chinese labs, and customers worry about security, supply and regulation"
  - "Not fully open: Amazon hasn't released training data or code, so it doesn't meet the Open Source Initiative's definition of open-source AI"
  - "Greenlight (preview): write a rule like 'refunds over $200 need a manager's approval' in plain English, and Greenlight enforces it outside the AI model, so a $201 refund gets blocked even if the agent is tricked or confused. No pricing or launch date yet"
whyItMatters: "There are two kinds of AI: models you rent from a company like OpenAI, and open models you can download and run yourself. Until now the strongest free models mostly came from China, which made some companies nervous. Amazon releasing one gives businesses a U.S.-made option they can keep inside their own systems. Greenlight tackles a separate problem: how to stop an AI assistant from doing something it shouldn't, like giving away a refund."
consultingAngle: "Most small businesses won't download Ergo themselves; it needs serious servers. It matters indirectly: cheaper, capable open models push down what you pay for AI inside the apps you already use. If you're a mid-size company or a software vendor in a regulated field, like healthcare, finance or government contracting, Ergo is worth testing as a model you can run in your own environment with no data going to an outside AI lab. The bigger lesson is Greenlight's idea. Before you let any AI agent issue refunds, change orders or send money, write down your rules in plain language (limits, approval thresholds, what it must never do) and make sure the system enforces them, not just the AI's instructions."
suggestedTitles:
  - "Amazon Just Gave Away a Giant AI Model. Here's Why"
  - "How to Stop an AI Agent From Giving Away Your Money"
---
