<div align="center">

# dsh-finclose-workbench

**DSH 0.4.x के लिए केवल-पठन मासिक वित्तीय क्लोज़ वर्कबेंच और प्रीसेट प्लगइन**

DSH 0.4.x · v0.1.7 · Skill + Preset · शून्य-कॉन्फ़िगरेशन

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **हिन्दी** · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench` (Cordis ID: `perrylink-finclose-workbench`) मासिक वित्तीय क्लोज़ समीक्षा के लिए केवल-पठन वर्कबेंच है। यह `finance-close` कौशल, `/fin-close` कमांड और `Finance close` प्रीसेट (`id: finclose`) पंजीकृत कर स्थापित वित्तीय प्लगइन को क्रमबद्ध चलाता है और अनुपस्थित टूल को स्पष्ट रूप से "नहीं चलाया गया" चिह्नित करता है।

## मुख्य क्षमताएँ

- **क्लोज़ स्कोप लॉकिंग**: जाँच से पहले इकाई, मुद्रा, लेखांकन अवधि, सहिष्णुता और फ़ाइल सूची निर्धारित करता है।
- **निश्चित मल्टी-प्लगइन ऑर्केस्ट्रेशन**: `fin_statement_check`, `bankrec_match`, `ap_match`, `invoice_dedup` को क्रम से चलाता है और LLM मानसिक गणित से बचता है।
- **केंद्रीकृत अपवाद सारांश**: विसंगतियों, अनमिलित मदों और अनुपस्थित दस्तावेज़ों को साक्ष्य हैश सहित समेकित करता है।
- **अविनाशी वर्कपेपर डिलीवरी**: `dsh-deliverables` होने पर XLSX / Word / PDF, अन्यथा समीक्षा योग्य Markdown सारांश देता है—मूल फ़ाइलें अपरिवर्तित रहती हैं।

## प्रवेश बिंदु

| प्रकार | नाम | विवरण |
| --- | --- | --- |
| Skill | `finance-close` | क्लोज़ स्कोप, इनटेक, निश्चित मिलान, अपवाद सारांश और वर्कपेपर डिलीवरी का संचालन करता है। |
| Command | `/fin-close` | निर्दिष्ट अवधि के लिए मासिक क्लोज़ मिलान शुरू करता है (जैसे `/fin-close 2026-11`)। |
| Preset | `Finance close` (`id: finclose`) | स्थापित वित्तीय प्लगइन और कठोर केवल-पठन भूमिका सीमाओं को जोड़ता है। |

## इंस्टॉलेशन

आवश्यकताएँ: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (शुद्ध ESM, कोई रनटाइम निर्भरता नहीं)।

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

आवश्यकतानुसार `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources` और `dsh-deliverables` के साथ उपयोग करें या `samples/three-statement.json` से परीक्षण करें।

## कॉन्फ़िगरेशन

यह प्लगइन शून्य-कॉन्फ़िगरेशन है और इसमें कोई Schemastery `Config` कुंजी या अलग स्टोरेज डायरेक्टरी नहीं है। प्रीसेट विवरण [docs/configuration.md](docs/configuration.md) में देखें।

## सुरक्षा और गोपनीयता

- **कठोर केवल-पठन सीमा**: कोई जर्नल पोस्टिंग, भुगतान, कर दाखिल करना या ERP/बैंक लेखन नहीं; हर अपवाद के लिए मानव पुष्टि आवश्यक है।
- **कोई ऑडिट समर्थन नहीं**: कोई ऑडिट, आश्वासन या कर निष्कर्ष जारी नहीं करता।
- **शून्य क्रेडेंशियल व शून्य नेटवर्क**: पासवर्ड, OTP, UKey या API कुंजी से संपर्क नहीं; कोई बाहरी कॉल या टेलीमेट्री नहीं।

## दस्तावेज़ और लाइसेंस

- चीनी मार्केट विवरण: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- अंग्रेज़ी मार्केट विवरण: [docs/MARKET-en.md](docs/MARKET-en.md)
- स्क्रीनशॉट स्टोरीबोर्ड: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- विस्तृत कॉन्फ़िगरेशन और परिवार: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- लाइसेंस: Apache-2.0, [LICENSE](LICENSE) देखें
