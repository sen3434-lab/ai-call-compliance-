/* AI call disclosure builder — client-side only, no tracking, no network calls. */
(function () {
  const ALL_PARTY = {
    CA: "California (Penal Code 632, 632.7, 631)",
    CT: "Connecticut (Gen. Stat. 52-570d)",
    DE: "Delaware (11 Del. C. 1335, 2402)",
    FL: "Florida (Fla. Stat. 934.03)",
    IL: "Illinois (720 ILCS 5/14-2)",
    MD: "Maryland (Cts. & Jud. Proc. 10-402)",
    MA: "Massachusetts (G.L. c. 272 s.99)",
    MT: "Montana (MCA 45-8-213)",
    NV: "Nevada (NRS 200.620)",
    NH: "New Hampshire (RSA 570-A:2)",
    PA: "Pennsylvania (18 Pa.C.S. 5703, 5704)",
    WA: "Washington (RCW 9.73.030)"
  };

  const LINES = {
    en: {
      inbound: {
        on: '“Thanks for calling {business}. I\'m {agent}, an AI assistant, and this call is recorded and transcribed. How can I help?”',
        off: '“Thanks for calling {business}. I\'m {agent}, an AI assistant. I\'m not recording this call — I\'m just writing a short note as we talk. How can I help?”',
        pause: '“Thanks for calling {business}. I\'m {agent}, an AI assistant, and this call is recorded and transcribed. If you\'d rather not be recorded, say ‘stop recording’ and I\'ll continue without it or have a person call you back.”'
      },
      outbound_info: {
        on: '“Hi, this is {agent}, an AI assistant calling for {business} about your appointment on {date}. This call is recorded. Is now still a good time?”',
        off: '“Hi, this is {agent}, an AI assistant calling for {business} about your appointment on {date}. Is now still a good time?”',
        pause: '“Hi, this is {agent}, an AI assistant calling for {business} about your appointment on {date}. This call is recorded — if you\'d rather not be, say so and I\'ll continue without recording or have a person call you.”'
      },
      outbound_marketing: {
        on: '“Hi {name}, this is {agent}, an AI assistant calling for {business}. You asked us to contact you about {offer} — I\'m following up on that request. This call is recorded. Do you still want to hear about it? If not, say ‘stop’ and I\'ll remove you from our list.”',
        off: '“Hi {name}, this is {agent}, an AI assistant calling for {business}. You asked us to contact you about {offer} — I\'m following up on that request. Do you still want to hear about it? If not, say ‘stop’ and I\'ll remove you from our list.”',
        pause: '“Hi {name}, this is {agent}, an AI assistant calling for {business}, following up on your request about {offer}. This call is recorded; if you\'d rather not be recorded, say so and I\'ll take your answer without it or have a person call you. Otherwise, do you still want to hear about it?”'
      },
      voicemail: {
        on: '“Hi, this is {agent}, an AI assistant from {business}, calling about your appointment on {date}. This message is not recorded to voicemail. Please call {callback}. Again, {callback}.”',
        off: '“Hi, this is {agent}, an AI assistant from {business}, calling about your appointment on {date}. Please call {callback}. Again, {callback}.”',
        pause: '“Hi, this is {agent}, an AI assistant from {business}, calling about your appointment on {date}. Please call {callback}. Again, {callback}.”'
      },
      eu: '“Thank you for calling {business}. I\'m {agent}, an AI assistant — you\'re interacting with an AI system, not a person. This call is recorded for quality and follow-up. You can ask for a human at any time.”',
      ko: '“안녕하세요, {business}입니다. 저는 AI 상담원입니다. 이 통화는 상담 내용 확인을 위해 녹음·전사되고 있습니다. 사람 상담원과 통화를 원하시면 말씀해 주세요.”'
    },
    ko: {
      inbound: {
        on: '“안녕하세요, {business}입니다. AI 상담원 {agent}입니다. 이 통화는 정확한 안내를 위해 녹음·전사되고 있습니다. 무엇을 도와드릴까요?”',
        off: '“안녕하세요, {business}입니다. AI 상담원 {agent}입니다. 이 통화는 녹음하지 않고, 상담 내용만 짧게 기록하겠습니다. 무엇을 도와드릴까요?”',
        pause: '“안녕하세요, {business}입니다. AI 상담원 {agent}입니다. 이 통화는 녹음·전사됩니다. 원하지 않으시면 \'녹음 중지\'라고 말씀해 주세요. 녹음 없이 진행하거나 사람이 다시 연락드리겠습니다.”'
      },
      outbound_info: {
        on: '“안녕하세요, 고객님. {business}에서 {date} 예약 안내로 연락드린 AI 상담원 {agent}입니다. 이 통화는 녹음됩니다. 지금 통화 가능하실까요?”',
        off: '“안녕하세요, 고객님. {business}에서 {date} 예약 안내로 연락드린 AI 상담원 {agent}입니다. 지금 통화 가능하실까요?”',
        pause: '“안녕하세요, 고객님. {business}에서 {date} 예약 안내로 연락드린 AI 상담원 {agent}입니다. 이 통화는 녹음됩니다. 녹음을 원하지 않으시면 말씀해 주세요. 지금 통화 가능하실까요?”'
      },
      outbound_marketing: {
        on: '“안녕하세요, {name}님. {business}의 AI 상담원 {agent}입니다. {offer} 관련해 연락 요청을 주셔서 연락드렸습니다. 이 통화는 녹음됩니다. 계속 들으시겠습니까? 원하지 않으시면 \'그만\'이라고 말씀해 주세요.”',
        off: '“안녕하세요, {name}님. {business}의 AI 상담원 {agent}입니다. {offer} 관련해 연락 요청을 주셔서 연락드렸습니다. 계속 들으시겠습니까? 원하지 않으시면 \'그만\'이라고 말씀해 주세요.”',
        pause: '“안녕하세요, {name}님. {business}의 AI 상담원 {agent}입니다. {offer} 관련해 연락 요청을 주셔서 연락드렸습니다. 이 통화는 녹음됩니다만, 원하지 않으시면 녹음 없이 진행하겠습니다. 계속 들으시겠습니까?”'
      },
      voicemail: {
        on: '“안녕하세요, {business}의 AI 상담원 {agent}입니다. {date} 예약 관련 연락드렸습니다. 이 통화는 보이스메일에 녹음되지 않았습니다. {callback}로 연락 주세요. 다시 한 번, {callback}입니다.”',
        off: '“안녕하세요, {business}의 AI 상담원 {agent}입니다. {date} 예약 관련 연락드렸습니다. {callback}로 연락 주세요. 다시 한 번, {callback}입니다.”',
        pause: '“안녕하세요, {business}의 AI 상담원 {agent}입니다. {date} 예약 관련 연락드렸습니다. {callback}로 연락 주세요. 다시 한 번, {callback}입니다.”'
      },
      eu: '“Thank you for calling {business}. I\'m {agent}, an AI assistant — you\'re interacting with an AI system, not a person. This call is recorded for quality and follow-up. You can ask for a human at any time.”',
      ko: '“안녕하세요, {business}입니다. 저는 AI 상담원입니다. 이 통화는 상담 내용 확인을 위해 녹음·전사되고 있습니다. 사람 상담원과 통화를 원하시면 말씀해 주세요.”'
    }
  };

  const NOTES = {
    en: {
      base: [
        "AI disclosure and recording disclosure both sit before any substantive question.",
        "Say it again in the agent's first sentence even if the IVR already said it — Washington requires the announcement inside the recording."
      ],
      allParty: function (state) {
        return [
          state + " requires every party's consent or knowledge: ask, wait for yes, and log the result. An announcement alone is weaker evidence.",
          "California: Penal Code 632.7 removes the confidentiality limb when either end is a mobile phone — assume all-party.",
          "If the platform cannot stop recording mid-call, use the transfer variant and say so; do not offer an exit you cannot honour."
        ];
      },
      otherUs: ["Most other states follow the federal one-party rule for phone calls, but keep the announcement — it costs one sentence."],
      eu: ["EU AI Act Art. 50 applies from 2 August 2026: tell the person they are interacting with an AI system, in their language, before the substance."],
      uk: ["UK: UK GDPR + PECR for recording and marketing; same disclosure sentence works."],
      ko: ["Korea: AI 기본법 제31조 requires prior notice of generative-AI-based service and labelling of AI output; 통신비밀보호법 governs recording."],
      marketing: ["Marketing calls need prior express written consent in the US (47 CFR 64.1200(a)(3)). An announcement is not consent — without a retrievable consent record, do not run this flow."],
      voicemail: ["Voicemail: identify the business, give a callable number (47 CFR 64.1200(b)(2)); marketing messages also need an opt-out route."],
      off: ["Only say 'not recorded' when no audio or transcript is retained and no vendor receives the stream. A hosted STT vendor means you are recording."]
    },
    ko: {
      base: [
        "AI 고지와 녹음 고지가 본격적인 질문보다 앞에 있어야 합니다.",
        "IVR 안내가 이미 있었더라도 에이전트 첫 문장에서 다시 말하세요. 워싱턴주는 안내가 녹음 안에 담겨야 한다고 봅니다."
      ],
      allParty: function (state) {
        return [
          state + "는 전원 동의·인지가 필요합니다. 묻고, '네'를 기다리고, 결과를 기록하세요.",
          "캘리포니아는 Penal Code 632.7 때문에 휴대전화 통화에서 비밀성 요건이 사라집니다. 전원 동의로 가정하세요.",
          "통화 중 녹음 정지가 불가능한 플랫폼이면 전환형 문구를 쓰고, 지킬 수 없는 거절 경로를 제시하지 마세요."
        ];
      },
      otherUs: ["대부분의 다른 주는 통화에 1인 동의 기준을 따르지만, 한 문장짜리 안내는 유지하세요."],
      eu: ["EU AI법 제50조가 2026년 8월 2일부터 적용됩니다. 상대의 언어로, 본격 대화 전에 AI임을 알리세요."],
      uk: ["영국은 UK GDPR과 PECR이 적용됩니다. 같은 문장으로 처리됩니다."],
      ko: ["한국: AI 기본법 제31조(사전 고지·결과물 표시)와 통신비밀보호법(녹음), 개인정보보호법(음성정보 처리·위탁)을 함께 보세요."],
      marketing: ["마케팅 통화는 미국에서 사전 서면 동의가 필요합니다(47 CFR 64.1200(a)(3)). 안내는 동의가 아닙니다. 번호로 찾을 수 있는 동의 기록이 없으면 이 흐름을 돌리지 마세요."],
      voicemail: ["보이스메일: 사업자 신원과 연락 가능한 번호를 남기세요(47 CFR 64.1200(b)(2)). 마케팅 메시지는 거부 수단도 필요합니다."],
      off: ["오디오·전사를 보관하지 않고 외부 업체에 스트림이 가지 않을 때만 '녹음하지 않는다'고 말할 수 있습니다. 외부 STT를 거치면 녹음입니다."]
    }
  };

  function el(id) { return document.getElementById(id); }

  function fill(text, vals) {
    return text.replace(/\{(\w+)\}/g, function (m, k) { return vals[k] || m; });
  }

  function build() {
    const lang = (el("lang") && el("lang").value) || "en";
    const dir = el("direction").value;
    const region = el("region").value;
    const rec = el("recording").value;
    const business = (el("business").value || "{business}").trim();
    const agent = (el("agent").value || (lang === "ko" ? "에이비" : "Ava")).trim();
    const L = LINES[lang];
    const N = NOTES[lang];
    let line;
    let notes = N.base.slice();

    if (region === "EU") {
      line = fill(L.eu, { business: business, agent: agent });
      notes = [N.eu[0], N.base[1]];
    } else if (region === "UK") {
      line = fill(L.eu, { business: business, agent: agent });
      notes = [N.uk[0], N.base[1]];
    } else if (region === "KR") {
      line = fill(L.ko, { business: business, agent: agent });
      notes = [N.ko[0], N.base[0]];
    } else {
      const variant = L[dir] || L.inbound;
      line = fill(variant[rec] || variant.on, {
        business: business, agent: agent, date: "{date}", callback: "{callback}",
        name: "{name}", offer: "{offer}"
      });
      if (ALL_PARTY[region]) notes = notes.concat(N.allParty(ALL_PARTY[region]));
      else notes = notes.concat(N.otherUs);
      if (dir === "outbound_marketing") notes.push(N.marketing[0]);
      if (dir === "voicemail") notes.push(N.voicemail[0]);
      if (rec === "off") notes.push(N.off[0]);
    }

    el("lineOut").textContent = line;
    const ul = el("noteList");
    ul.innerHTML = "";
    notes.forEach(function (n) {
      const li = document.createElement("li");
      li.textContent = n;
      ul.appendChild(li);
    });
    el("regionTag").textContent = region === "US-other" ? "US · non-all-party state" : region;
    el("dirTag").textContent = dir.replace("_", " ");
  }

  function init() {
    if (!el("builder")) return;
    ["direction", "region", "recording", "business", "agent", "lang"].forEach(function (id) {
      const node = el(id);
      if (node) node.addEventListener("input", build);
      if (node) node.addEventListener("change", build);
    });
    el("copyBtn").addEventListener("click", function () {
      const text = el("lineOut").textContent;
      const ko = (el("lang") ? el("lang").value : "en") === "ko";
      const done = ko ? "복사됨" : "Copied";
      const reset = ko ? "문구 복사" : "Copy line";
      function flash() {
        el("copyBtn").textContent = done;
        setTimeout(function () { el("copyBtn").textContent = reset; }, 1400);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(flash, flash);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta); flash();
      }
    });
    build();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
