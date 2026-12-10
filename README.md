# AI Voice Agent Compliance Pack — recording consent, AI disclosure, TCPA / EU AI Act / Korea

Put an AI phone agent on the line without wiretap, TCPA or AI-disclosure exposure. This repository holds the **free browser-based disclosure script builder** and the public reference pages behind it; the downloadable pack (12-state consent matrix, 13 opening lines, consent log, client addendum, 30-minute audit) is sold separately.

- **Free disclosure builder (no sign-up, runs in the browser):** https://ai-call.ozfortune.site/
- **한국어 문구 생성기 · AI 기본법 제31조 정리:** https://ai-call.ozfortune.site/ko/
- **12 two-party-consent states:** https://ai-call.ozfortune.site/two-party-consent-states.html
- **13 opening lines (free samples):** https://ai-call.ozfortune.site/ai-call-disclosure-scripts.html
- **TCPA and AI voices:** https://ai-call.ozfortune.site/tcpa-ai-voice.html
- **The 35-page pack, $19:** https://senator54.gumroad.com/l/ai-call-compliance
- **Free 2-page starter (no card):** https://senator54.gumroad.com/l/ai-call-disclosure-starter

## The problem

An agency that puts an AI voice agent on a client's phone line has to answer three questions in the first ten seconds of every call, and they come from three different legal systems at once:

- **US state wiretap law** — 12 states require all-party consent or at least all-party awareness before recording; the rest are one-party. Which rule applies depends on where the *person being called* is, not where you are.
- **Federal TCPA** — the FCC treats an AI-generated voice as an "artificial voice" (FCC 24-17), which changes consent and disclosure duties for outbound campaigns.
- **EU AI Act Art. 50 and Korea's AI framework act (AI 기본법 제31조)** — both impose a duty to tell the person they are talking to a machine, and Korean law adds 통신비밀보호법 and 개인정보보호법 duties on recording.

Most teams handle one of the three and learn about the other two from a demand letter.

## What the free builder does

Pick the call type (inbound, outbound, marketing, voicemail) and the state or country; it produces the opening line plus the reason each clause is worded the way it is. Everything runs client-side — nothing you type is sent to a server, and there is no account.

## What the paid pack adds

| Item | Detail |
| --- | --- |
| 12-state consent matrix | Which statute decides the answer in each state, with citation and check date |
| 13 opening lines | Inbound, outbound, marketing, voicemail, callback, and Spanish variants |
| Consent log | The 11 fields a wiretap or TCPA complaint asks for, one row per call |
| Client addendum | 12 clauses between the agency and the client, editable DOCX |
| 30-minute audit + 7-day rollout | Checklists for going live on a new client's line |
| 35 pages (EN) / 23 pages (KO) | English edition and Korean edition sold separately |

## Repository contents

- `index.html` — the English landing page and disclosure builder
- `ko/index.html` — Korean landing page and builder
- `two-party-consent-states.html` — the 12-state reference table
- `ai-call-disclosure-scripts.html` — free sample opening lines
- `tcpa-ai-voice.html` — TCPA and AI voice notes
- `assets/` — styles shared by the pages
- `ko/AI-통화-오프닝-문구-5개.pdf` — free 5-line Korean PDF

## Automation

The companion n8n workflow — one row per call with the 11 fields a wiretap or TCPA complaint asks for — is described here: https://community.n8n.io/t/ai-call-consent-logger-one-row-per-call-with-the-11-fields-a-wiretap-or-tcpa-complaint-asks-for/334689

## Not legal advice

This is operational material for agencies and in-house teams: it tells you what to check and gives you wording to start from. It is not legal advice and it is not a compliance certificate. Statutes and state rules change; each page lists the date it was checked.
