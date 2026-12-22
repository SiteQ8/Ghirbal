<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="Ghirbal">
  </picture>
</p>
<!-- /logo -->

# Ghirbal (غربال)

Ghirbal is Arabic for a sieve. Paste a log, the source of an email, a threat report or
a ransom note, and it keeps the indicators of compromise: sorted by type, without
repeats, and ready for your own report. It is for SOC, forensics and threat
intelligence analysts, and the text you paste never leaves the browser.

**Open it: https://siteq8.github.io/Ghirbal/**

![Ghirbal with its sample incident, 28 indicators in twelve types](docs/screenshots/02-sifted.png)

## What it does

- **Finds twelve types**: IPv4 and IPv6 addresses, domains, URLs, MD5, SHA-1 and
  SHA-256 hashes, email addresses, CVE identifiers, ATT&CK techniques, Windows registry
  keys and Bitcoin wallets.
- **Reads defanged text**: `hxxps://evil[.]example`, `203.0.113[.]42` and
  `admin[at]corp[.]example` are understood as they are.
- **Writes defanged text**: one button turns every indicator into a form nobody can
  click, for a report or a message.
- **Marks addresses that are not on the internet**: private, loopback, link-local,
  multicast and reserved IPv4 addresses, and those a carrier shares between its
  customers (`cgnat`), carry a tag and can be hidden.
- **Leaves out file names**: `invoice.docx` is not taken for a domain.
- **Links to the sites where analysts look an indicator up**, for all types but email
  addresses and registry keys.
- **Exports** CSV, JSON, a STIX 2.1 bundle or a plain list, defanged.

![The same results, defanged and without the private addresses](docs/screenshots/03-defanged.png)

## Use

1. Open the page, or clone the repository and open `index.html`. It needs no server and
   no connection.
2. Paste a text or open a file (`.txt`, `.log`, `.eml`, `.csv`, `.json`, `.md`, `.html`).
   The results follow as you type.
3. Filter, hide the private addresses, defang if the list is going into a report, then
   save it.

**Load the sample** fills in an invented incident that touches all twelve types. Its
addresses are the ones reserved for documentation, its names end in `.example` and its
hashes are those of the EICAR test file.

## What each type becomes

| Type | Looked up at | In a STIX 2.1 bundle |
| --- | --- | --- |
| IPv4 | VirusTotal, AbuseIPDB, Shodan | `indicator`, `[ipv4-addr:value = '…']` |
| IPv6 | VirusTotal, Shodan | `indicator`, `[ipv6-addr:value = '…']` |
| Domain | VirusTotal, urlscan, WHOIS | `indicator`, `[domain-name:value = '…']` |
| URL | VirusTotal, urlscan | `indicator`, `[url:value = '…']` |
| MD5, SHA-1, SHA-256 | VirusTotal, MalwareBazaar | `indicator`, `[file:hashes.… = '…']` |
| Email address | none | `indicator`, `[email-addr:value = '…']` |
| Registry key | none | `indicator`, `[windows-registry-key:key = '…']` |
| CVE | NVD, cve.org | `vulnerability` with a `cve` reference |
| ATT&CK technique | attack.mitre.org | left out |
| Bitcoin wallet | Blockchain.com | left out |

## Privacy

The page is one file and its fonts. It has no analytics and no server behind it, and it
asks no other site for anything. The only thing that can leave is an indicator you send
yourself, by pressing a link to one of the sites above, so think before you press it for
an address that is yours.

## Limits

Ghirbal matches the shape of an indicator. It does not know whether it is hostile, and a
version number can look like an address. Text wrapped in base64, or defanged in an
unusual way, has to be decoded first.

A bare name that ends in `.sh`, `.pl`, `.py`, `.md`, `.zip` or `.mov` is taken for a file,
although these are endings of real domains too. It is found when it stands in a link or
after an @. Of ATT&CK, only the numbers that begin with T1 are read, so the techniques for
industrial systems, which begin with T0, are missed. Check before you block.

`node tests/extract.test.js` asks the page's own code what it takes out of a few lines.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Ghirbal is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). New kinds of indicator, and new ways of writing them, keep turning up in reports. None goes into the chapter before its pattern has been tried in Ghirbal on real text. It adds:

- A small example in secure design: a tool that handles sensitive text in the browser and sends none of it to a server (chapter 9, Application Security and Open Banking)
- Twelve types of indicator, and how each is recognised in a text (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- An exercise on an invented incident: take out its indicators and share them as STIX (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://siteq8.github.io/Ghirbal/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

غربال أداة للمحلل يلصق فيها سجلا أو تقريرا أو رسالة مشبوهة، فتستخرج منها مؤشرات الاختراق مرتبة بأنواعها وتكتبها كتابة آمنة لا تفتح بالضغط.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

تظهر في التقارير أنواع جديدة من المؤشرات وطرق جديدة في كتابتها، ولا يدخل شيء منها في الفصل قبل أن يجرب نمطه في غربال على نص حقيقي.

- مثال صغير في التطوير الآمن: أداة تعالج بيانات حساسة في المتصفح ولا ترسلها إلى خادم (الفصل 9، أمن التطبيقات والتطوير الآمن)
- اثنا عشر نوعا من مؤشرات الاختراق وكيف يعرف كل منها في النص (الفصل 14، مراقبة الأمن والعمليات الأمنية)
- تمرين على حادثة مختلقة: استخراج مؤشراتها وتجهيزها للمشاركة بصيغة STIX (الفصل 15، الاستجابة للحوادث والتحقيق الرقمي)

في [صفحة عن الأداة](https://siteq8.github.io/Ghirbal/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT. See [LICENSE](LICENSE).
