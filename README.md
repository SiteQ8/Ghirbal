# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> Ghirbal (غربال)

<!-- film -->
![Ten seconds of Ghirbal: the source of a phishing email goes in, and nine indicators come out, written so that nobody opens them by mistake](about/flow.gif)

Paste a log or an email and it pulls out the addresses, links and hashes.

**[Open it](https://siteq8.github.io/Ghirbal/)** | [How it works](https://siteq8.github.io/Ghirbal/about/) | [بالعربية](#بالعربية)
<!-- /film -->

Ghirbal is Arabic for a sieve. It takes a threat report or a ransom note as well, keeps
the indicators of compromise and sorts them by type, without repeats. It is made for SOC,
forensics and threat intelligence analysts, and the text never leaves the browser.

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
- **Keeps a name with a borrowed letter whole**, in the form it has in DNS, so a Cyrillic
  letter in a domain comes out as `xn--…`.
- **Links to the sites where analysts look an indicator up**, for all types but email
  addresses and registry keys.
- **Exports** CSV, JSON, a STIX 2.1 bundle or a plain list, defanged.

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
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Chapter 19 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), follows indicators to the operations centre and, once an incident is over, to the national CERT. Ghirbal is the part of it you can try by hand. A new kind of indicator is tried here on a real text before I write about it there.

Ghirbal is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
الصق السجل أو الرسالة فيستخرج لك العناوين والروابط والبصمات.

**[افتحها](https://siteq8.github.io/Ghirbal/)** | [شرحها](https://siteq8.github.io/Ghirbal/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

فصل مراقبة الأمن في كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) يشرح أين تقع مؤشرات الاختراق من استخبارات التهديدات، وغربال هو الجزء الذي تجربه بيدك، ولا أكتب هناك عن نوع جديد قبل أن أجربه هنا على نص حقيقي.

غربال من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

MIT. See [LICENSE](LICENSE).
