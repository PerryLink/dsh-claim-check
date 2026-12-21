<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-tool-card-2026-12-13.png" width="100%" alt="dsh-claim-check का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में claim_check कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और टूल का वास्तविक आउटपुट">

<sub>वास्तविक टूल-परिणाम कार्ड: `claim_check` ने `disproven` दिया — उद्धृत अंश स्रोत के अक्षर 24–77 पर शब्दशः मिलता है, लेकिन स्रोत के चार संख्यात्मक अंकों में `0.80` नहीं है और लेबल-मान `d = 0.80` स्रोत के `d = 0.45` का खंडन करता है; उसी टर्न में वास्तविक `claim_bind` (verified) और `claim_report` (Markdown + SARIF) कॉल भी हुए।</sub>

# dsh-claim-check

वर्तमान संस्करण `0.1.21`।

**क्या स्रोत वास्तव में लिखे गए दावे का समर्थन करता है?**

*बाइट-स्तर, नियतात्मक, पुनर्गणनीय: शब्दशः अंश, संख्याएँ, लेबल किए गए मान, निषेध और हेजिंग। पैराफ़्रेज़ को `insufficient` के रूप में रिपोर्ट किया जाता है — कभी "समर्थित" के रूप में नहीं।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## यह क्या करता है

- **शब्दशः अंश जाँच** — दावे का हर उद्धृत अंश स्रोत में मौजूद होना चाहिए (स्पेस और Unicode सामान्यीकृत)।
- **संख्या जाँच** — दावे का हर संख्यात्मक लिटरल स्रोत में मौजूद होना चाहिए, फ़ॉर्मैटिंग सहनशीलता के साथ (`2.50` = `2.5`)।
- **लेबल किए गए मान की जाँच** — जब दावा `d = 0.80` कहता है और स्रोत `d = 0.45` कहता है, तो दावा `disproven` होता है और दोनों मान दिखाए जाते हैं। यही "एक संख्या गायब है" को असली विरोधाभास बनाता है।
- **ध्रुवता (polarity) जाँच** — निषेधित वाक्य के किसी अंश पर खड़ा सकारात्मक दावा ("**not** significant") `contradicted` होता है।
- **तीव्रता (strength) जाँच** — हेज्ड या सहसंबंध-सूचक वाक्य ("may be associated", "preliminary") को कारण-निष्कर्ष ("proves", "demonstrates") के रूप में बेचना `contradicted` होता है।
- **REP एकीकरण** — स्रोत स्नैपशॉट + दावा + निर्णय + जाँचें एक वैध रिकॉर्ड बनाते हैं; `claim_bind` उस एविडेंस के विरुद्ध जाँचता है जो `doc_anchor` / `cite_verify` पहले से संग्रहीत कर चुके हैं।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-light.svg" width="100%" alt="dsh-claim-check संरचना: एक दावा और उसका स्रोत पाठ शब्दशः अंश खोज, संख्या मिलान, लेबल किए गए मानों की तुलना और ध्रुवता/तीव्रता जाँचों से गुज़रते हैं, जिससे checks[] और व्युत्पन्न निर्णय बनता है जो REP v1 एविडेंस, दावा और निर्णय रिकॉर्ड में सील हो जाता है">
</picture>

*संरचना: निकालना → तुलना करना → दर्ज करना; `checks[]` और `verdict` दो आउटपुट हैं, और बिना शब्दशः अंश वाला पैराफ़्रेज़ "समर्थित" के बजाय `insufficient` है। डायग्राम के अंदर टोकन लेबल असली टूल और जाँचों के नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

## यह क्या नहीं करता

- **कोई अर्थ-विश्लेषण नहीं।** बिना शब्दशः अंश वाला पैराफ़्रेज़ `insufficient` है, "समर्थित" नहीं। यह जानबूझकर रखी गई सीमा है, बग नहीं।
- **डेटा का पुनर्विश्लेषण नहीं।** यह नहीं जाँचता कि अंतर्निहित आँकड़ा सही है या नहीं — वह `dsh-statcheck` का काम है।
- **PDF पढ़ना नहीं।** पहले पाठ निकालें (`dsh-doc-anchor`)।
- **कदाचार के आरोप नहीं।** निर्णय पाठ के बारे में होता है, कभी लेखकों के बारे में नहीं।
- **मॉडल कॉल नहीं।** हर निष्कर्ष दो स्ट्रिंग्स से पुनर्गणनीय है।

## निर्णयों का अर्थ

| निर्णय | अर्थ |
|---|---|
| `verified` | एक शब्दशः अंश मिला **और** संख्याएँ मेल खाती हैं (और ध्रुवता/तीव्रता का कोई विरोधाभास नहीं) |
| `disproven` | उद्धृत अंश अनुपस्थित है, या कोई लेबल किया गया मान स्रोत का खंडन करता है |
| `contradicted` | उद्धृत वाक्य का निषेध या हेजिंग उलट दिया गया है |
| `insufficient` | कोई शब्दशः अंश नहीं (पैराफ़्रेज़), या संख्या गायब है, या स्रोत कुछ नहीं कहता |
| `unverified` | REP v1 में बिना जाँचने योग्य सामग्री वाले दावे के लिए आरक्षित; v0.1 ऐसे पैराफ़्रेज़ को `insufficient` रिपोर्ट करता है |

`insufficient` का अर्थ कभी "झूठा" नहीं, और कभी "साफ़" नहीं।

## टूल

### `claim_check`

`{ claim, text? | path?, quote?, persist? }` → `{ ok, verdict, checks[], quotes[], labels[], evidenceId?, claimId?, recordPath? }`.

### `claim_bind`

`{ claim, evidenceId, quote?, persist? }` — REP स्टोर से एविडेंस का टेक्स्ट स्नैपशॉट पढ़ता है और वहीं दावा + निर्णय लिखता है।

### `claim_report`

`{ claim, verdict, checks }` → `{ ok, markdown, sarif }`. विफल/चेतावनी वाली जाँचें SARIF परिणाम बनती हैं।

### त्रुटि कोड

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `EVIDENCE_UNKNOWN` · `STORE_ERROR`

## संगतता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (2026-12-18 को सत्यापित); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer श्रेणियाँ `package.json` में हैं। |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core @perrylink/dsh-claim-check
dsh --profile <name> --dump-config | grep @perrylink/dsh-claim-check
```

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` कुछ भी माउंट नहीं करता |
| `root` | `.claim-check` | स्टोर और रिकॉर्ड का रूट |
| `workspaceRoot` | `process.cwd()` | स्रोत पथ इसके अंदर ही हल होने चाहिए |
| `maxChars` | `2000000` | स्रोत-अक्षर सीमा (विफल होती है, कभी काटती नहीं) |
| `persist` | `true` | एविडेंस + दावा + रिकॉर्ड संग्रहीत करता है |

## मूल्यांकन

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-claim-check-tool-card-2026-12-13.png`: टूल का वास्तविक आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; इस रिपॉज़िटरी में `samples/quickstart` नहीं है, इसलिए इनपुट टूल स्कीमा और README से बनाया गया न्यूनतम वैध इनपुट है और spec में `input_constructed: true` के रूप में चिह्नित है; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं।

![dsh-claim-check बेंचमार्क: 50 जमे हुए दावों वाली रिग्रेशन बेसलाइन पर असली आउटपुट — निर्णय सटीकता 1, अति-दावे की दर 0, समर्थित दावों पर झूठे अलार्म की दर 0](https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-demo.gif)

*इलस्ट्रेटिव मॉकअप — वास्तविक कमांड आउटपुट से रेंडर किए गए फ़्रेम; यह स्क्रीनशॉट नहीं है।*

*एनिमेटेड: जमे हुए `dsh-research-bench` claims v0.1.0 सेट पर `node bench/run-claims.mjs` (सहोदर बेंच चेकआउट `BENCH_DIR` से दिया गया; कोई नेटवर्क नहीं, कोई मॉडल कॉल नहीं; 2026-11-21 को दोबारा चलाया गया)। ये रिग्रेशन-बेसलाइन के आँकड़े हैं, कोई निष्पक्ष अनुमान नहीं — नीचे होल्ड-आउट सेक्शन 0.96 रिपोर्ट करता है।*

### रिग्रेशन बेसलाइन — `dsh-research-bench` claims v0.1.0 (50 केस)

```sh
pnpm run bench:claims
```

| मीट्रिक | मान |
|---|---:|
| निर्णय सटीकता | **1.00** |
| verified की precision / recall | **1.00 / 1.00** |
| insufficient की precision / recall | **1.00 / 1.00** |
| contradicted की precision / recall | **1.00 / 1.00** |
| disproven की precision / recall | **1.00 / 1.00** |
| अति-दावे की दर (असमर्थित को verified कहा गया) | **0.00** |
| समर्थित दावों पर झूठे अलार्म की दर | **0.00** |

प्रति-केस कच्चे अनुमान: [`bench/results-claims.json`](bench/results-claims.json)।

**वैधता की चेतावनी (आँकड़े उद्धृत करने से पहले पढ़ें)।** 50 केस और डिटेक्टर नियम एक ही रूब्रिक से साथ-साथ लिखे गए, और विकास के दौरान एक समर्थित केस विफल होने के बाद ध्रुवता नियम संकीर्ण किया गया। ये आँकड़े **रिग्रेशन बेसलाइन हैं, वास्तविक पांडुलिपियों पर सटीकता का निष्पक्ष अनुमान नहीं**। नीचे होल्ड-आउट सेट अगला कदम है; यह उसी लेखक का टेम्पोरल होल्ड-आउट है, पूरी तरह ब्लाइंड बाहरी ऑडिट नहीं।

### होल्ड-आउट सेट — `dsh-research-bench` claims-heldout v0.1.0 (50 केस, 2026-11-08 को जमे)

```sh
pnpm run bench:claims-holdout
```

50 केस सहोदर `dsh-research-bench` वर्किंग ट्री में `data/claims-heldout/` पर रहते हैं (सात सिंथेटिक स्रोत, प्रत्येक में चार वाक्य) और पहले मूल्यांकन रन से पहले जमाए गए थे। `SUMMARY.json` में `heldOut: true`, `frozenAt: "2026-11-08"` और `sha256:016eaa67ba12ec1b3022e68dbc627b414c43733551fdd457b70dd1907e81d470` दर्ज है। रनर हर बार `cases.jsonl` का हैश दोबारा निकालता है और अगर जमा हुआ हैश अब मेल न खाए तो स्कोर करने से इनकार कर देता है; जमने के बाद कोई लेबल नहीं बदला गया।

| मीट्रिक | रिग्रेशन बेसलाइन | होल्ड-आउट |
|---|---:|---:|
| निर्णय सटीकता | 1.00 | **0.96** (48/50) |
| verified की precision / recall | 1.00 / 1.00 | **0.88 / 1.00** |
| insufficient की precision / recall | 1.00 / 1.00 | **1.00 / 1.00** |
| contradicted की precision / recall | 1.00 / 1.00 | **1.00 / 0.83** |
| disproven की precision / recall | 1.00 / 1.00 | **1.00 / 1.00** |
| अति-दावे की दर (असमर्थित को verified कहा गया) | 0.00 | **0.06** (2/35) |
| समर्थित दावों पर झूठे अलार्म की दर | 0.00 | **0.00** |

श्रेणी-वार सटीकता: supported 15/15, paraphrase 10/10, number-wrong 8/8, negated 6/7, quote-mined 4/5, insufficient 5/5.

प्रति-केस कच्चे अनुमान: [`bench/results-claims-holdout.json`](bench/results-claims-holdout.json); markdown: [`bench/results-claims-holdout.md`](bench/results-claims-holdout.md)।

**दोनों चूकें अति-दावे हैं, और दोनों संकेत-सूची की कवरेज के अंतराल हैं।** इस सेट पर उद्धरण की स्थिति, संख्या मिलान और लेबल किए गए मान का विरोधाभास सही थे; त्रुटियाँ ऐसे अर्थ-संकेत हैं जिन्हें शाब्दिक सूचियाँ नहीं जानतीं:

1. `claim-0034` (negated; अपेक्षित `contradicted`, अनुमानित `verified`)। स्रोत कहता है "The coating failed to improve rate capability..." और दावा केवल "improve rate capability at 4.2 V" उद्धृत करता है। "Failed to" अर्थगत निषेध है, पर v0.1 के निषेध संकेत `not` / `no` / `never` / ... हैं और इसमें यह शामिल नहीं, इसलिए ध्रुवता जाँच कभी नहीं चलती। संभावित सुधार: संकेत-सूची में `fail(?:ed|s)? to`, `unable to` और `declined to` जोड़ें, रिग्रेशन टेस्ट के साथ।
2. `claim-0045` (quote-mined; अपेक्षित `contradicted`, अनुमानित `verified`)। स्रोत कहता है "Cooling seems tied to canopy density..." और दावा कहता है कि यह किसी कारण-प्रभाव को "proves" करता है। "Seems tied to" सहसंबंध-सूचक/हेज्ड है, पर v0.1 के हेज संकेतों में यह नहीं, इसलिए तीव्रता जाँच कभी नहीं चलती। संभावित सुधार: हेज संकेतों में `seem(?:s|ed)?`, `appear(?:s|ed)?`, `tied to`, `linked to`, `tentative` और `exploratory` जोड़ें, टेस्ट के साथ।

ये ठीक वही केस हैं जिन्हें रिग्रेशन बेसलाइन उजागर नहीं कर सकती: बेसलाइन के केस वही लेखक संकेत-सूचियों के साथ लिख रहा था।

**स्वतंत्रता (ईमानदार)।** होल्ड-आउट सेट **पूरी तरह ब्लाइंड बाहरी ऑडिट नहीं है**। इसे रिग्रेशन बेसलाइन के उसी रूब्रिक लेखक ने `rubric/CLAIMS.md` से लिखा, और यह वही निर्माण-परंपराएँ अपनाता है (स्पष्ट डबल-कोट वाले अंश, प्रति दावा एक उद्धृत अंश, सिंथेटिक अंग्रेज़ी पैराग्राफ़)। स्वतंत्र सामग्री है: सात नए विषय, नए वाक्य, नई संख्याएँ, और `data/claims` से कोई स्रोत पैराग्राफ़ या दावा दोबारा नहीं लिया गया; लेबल पहले मूल्यांकन रन से पहले तय और हैश किए गए, और बाद में कोई लेबल नहीं बदला। यह एक टेम्पोरल होल्ड-आउट और संकेत-सूची की कवरेज का परीक्षण है, वास्तविक पांडुलिपियों पर सटीकता का निष्पक्ष अनुमान नहीं: सेट सिंथेटिक और छोटा है (प्रति श्रेणी 5–15 केस)। डेटासेट अभी सहोदर बेंच वर्किंग ट्री में रहता है; यह रिपॉज़िटरी रनर और जमे हुए परिणाम कमिट करती है, केस नहीं।

### टेस्ट

**26 टेस्ट** तीन फ़ाइलों में: evaluator (उद्धरण निष्कर्षण incl. possessive, पहला टोकन दोहराने पर सटीक उद्धरण ऑफ़सेट, वाक्य की स्थिति, verified / पैराफ़्रेज़ / अनुपस्थित उद्धरण / लेबल किए गए मान का विरोधाभास / निषेध उलटाव / हेज्ड अति-दावा / शून्य-परिणाम सटीकता / अंतराल उद्धरण / गायब संख्या / अनुपस्थित सामग्री), runtime/tools (REP रिकॉर्ड की वैधता, एविडेंस विरोध के बिना पुनः जाँच, persist=false, पथ एस्केप, संग्रहीत एविडेंस से बाइंड और पहले स्नैपशॉट के बजाय उसके टेक्स्ट स्नैपशॉट से; स्कीमा, रेंडरर, विफलता शाखा, पैकेज अनुबंध), mount (enabled/disabled माउंट अनुबंध)।

## ज्ञात सीमाएँ (v0.1)

- अप्रत्यक्ष उद्धरण, उद्धरण मार्कर और तालिका-खोज का विश्लेषण नहीं होता।
- हेजिंग पहचान शाब्दिक है (एक निश्चित संकेत-सूची), इसलिए उन क्रियाओं से बचने वाला कारण-निष्कर्ष निकल सकता है।
- उद्धृत *अंतराल* या नमूना आकार में दिशा नहीं होती, इसलिए ध्रुवता केवल दिशात्मक अंशों पर जाँची जाती है।
- गैर-अंग्रेज़ी दावे संरचनात्मक रूप से समर्थित हैं, पर संकेत-सूचियाँ केवल अंग्रेज़ी हैं।
- होल्ड-आउट रन ने दो ठोस संकेत-अंतराल पाए: `failed to` (अर्थगत निषेध) और `seems tied to` (हेज); दोनों ऊपर होल्ड-आउट सेक्शन में दर्ज हैं।

## लाइसेंस

Apache-2.0. रनटाइम में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
