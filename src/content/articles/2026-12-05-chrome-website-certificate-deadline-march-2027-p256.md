---
title: "Chrome Will Show a Full-Page Warning on Some Websites From March 15, 2027. Here's How to Check Yours"
date: 2026-12-05
summary: "Google says Chrome will stop trusting website security certificates issued by certificate authorities that use an older key type called ECDSA P-256, starting March 15, 2027. Visitors to affected sites will hit a full-page warning instead of the site. It's part of the industry's rush to quantum-safe encryption after this week's NSA warning, and most small businesses can fix it with one email to their web host."
source: 'https://blog.google/security/keeping-https-connections-safe-in-chrome/'
sourceName: 'Google'
company: 'Google'
audience: 'SMB'
formatFit: 'Both'
priority: 'High'
keyDetails:
  - "The deadline: from March 15, 2027, Chrome plans to stop trusting certificate authorities (the companies that issue the 'padlock' certificates for websites) whose own keys use ECDSA P-256"
  - "What visitors will see: a full-page warning screen in Chrome instead of your website. Most people will hit the back button, so an affected site effectively disappears for Chrome users"
  - "Who's affected: it depends on who issued your site's certificate, not on how your site was built. Google says it has contacted every certificate authority using affected keys but didn't name them or estimate how many sites are involved"
  - "What Google wants site owners to do: work with your certificate provider or web host to get a replacement certificate before the deadline, ideally from a provider that meets the government's CNSA 1.0 standard, and move server keys and connections to newer, quantum-safe settings"
  - "How to check in two minutes: in desktop Chrome, click the icon left of your web address, then 'Connection is secure,' then 'Certificate is valid,' and open the Details tab. For the intermediate and root certificates, if the public key shows 'EC' with curve 'P-256,' 'prime256v1' or 'secp256r1,' you're affected. The free Qualys SSL Labs test also shows the full chain, per The Decoder"
  - "Why now: Google published this December 3, a day after the NSA and nine tech companies urged a faster switch to quantum-resistant encryption. Chrome is also adding support for new post-quantum 'Merkle Tree Certificates' early next year"
whyItMatters: "The padlock in your browser bar is what tells customers a website is safe to type a credit card into. Google is changing which padlocks it trusts because AI and quantum computing are making some older encryption look weaker than expected. Most people won't need to do anything as visitors, but anyone who owns a website has a real deadline, and missing it means customers on the world's most popular browser get a scary warning page instead of your business."
consultingAngle: "Put this on the Q1 checklist now rather than discovering it on March 16. If your site is on Shopify, Squarespace, Wix, GoDaddy or a similar hosted platform, they manage certificates for you, so a quick support message asking 'Is my site ready for Chrome's March 15, 2027 P-256 change?' is usually all it takes. If you have a custom site, a developer or an agency, ask them to check the full certificate chain (not just the site's own certificate) and confirm in writing. Don't forget the less obvious web addresses: booking pages, customer portals, online ordering links and any subdomains. This is also a good moment to ask your IT provider for a broader post-quantum readiness plan, since Cloudflare and the federal government are now pointing to 2027 deadlines too."
suggestedTitles:
  - "Your Website Has a March 2027 Deadline From Google"
  - "Chrome Is About to Block Some Websites. Is Yours One of Them?"
---
