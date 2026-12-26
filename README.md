# CS System Conference Deadlines

Countdowns to computer **systems**, **architecture**, **ML systems**, **HPC**, **database**,
**networking** and **AI** conference deadlines.

Under the title, a timeline shows every open deadline at a glance: one row per category,
today at the left edge, a filled dot for a deadline from a published CFP and a hollow dot for an
expected one. It follows the subject filter and the "Show expected deadlines" box, offers 3, 6 or
12 months, names each dot on hover, and scrolls to the entry on click.

Built on [ai-deadlines](https://github.com/abhshkdz/ai-deadlines) by
[abhshkdz](https://github.com/abhshkdz), via the
[KAIST CASYS fork](https://github.com/casys-kaist/casys-kaist.github.io). The site machinery is
the same; the conference list is the part that is specific to this repository.

## Published CFPs, and clearly marked estimates

**Every deadline in [`_data/conferences/`](_data/conferences/) comes from a conference's own
call-for-papers or important-dates page.** Nothing there is extrapolated from a previous edition.

Conferences whose next CFP is not out yet appear too, but only as **estimates**: the previous
edition's deadline moved forward one year. They live in a separate, generated file
([`_data/expected.yml`](_data/expected.yml)) and are marked on the site — an **EXPECTED** label,
the countdown reads `20 days 22h 57m 24s (Expected)`, and the entry says which deadline it was
estimated from. A **Show expected deadlines** checkbox hides them. They are not in the `.ics`
export or in the tables below. See [Expected deadlines](#expected-deadlines).

Deadlines still move after a CFP is published. The `link` on every entry points at the page the
date came from — check it before you rely on one.

## What's covered

66 deadlines, for 2027 editions and the 2028 editions of SIGMOD, PODS, EDBT and FAST (last checked 2026-12-26). A struck-through paper deadline has already closed. The site
hides closed deadlines, but they stay in the data files and in this table as the record of
the cycle.

Regenerate this table with `python3 scripts/upcoming.py --markdown`.

<!-- BEGIN conference-table -->
### System (`SYS`)

| Conference | Abstract | Paper | Timezone | Notification | Conference dates | Venue | CORE | CSRankings | KIISE | BK21 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [NSDI (Fall) 2027](https://www.usenix.org/conference/nsdi27/call-for-papers) | 2026-09-10 | ~~2026-09-17~~ | America/New_York | 2026-12-08 | May 11-13, 2027 | Providence, RI, USA | National: USA | ✓ | 최우수 | 4 |
| [MMSys (Round 1) 2027](https://2027.acmmmsys.org/deadlines.html) | 2026-09-10 | ~~2026-09-17~~ | AoE | 2026-10-24 | March 30 - April 2, 2027 | Ghent, Belgium | A | — | 우수 | — |
| [EuroSys (Fall) 2027](https://2027.eurosys.org/cfp.html) | 2026-09-17 | ~~2026-09-24~~ | AoE | 2027-01-29 | April 19-23, 2027 | Rabat, Morocco | A | next tier | 최우수 | 2 |
| [SIGMETRICS (Fall round) 2027](https://www.sigmetrics.org/sigmetrics2027/pages/cfp.html) | — | ~~2026-10-09~~ | AoE | 2026-12-09 | June 7-10, 2027 | Atlanta, GA, USA | A* | ✓ | 최우수 | 3 |
| [RTAS 2027](https://2027.rtas.org/) | — | ~~2026-11-05~~ | AoE | 2027-01-28 | May 17-20, 2027 | Boulder, CO, USA | A | ✓ | 최우수 | 2 |
| [SenSys (2nd deadline) 2027](https://sensys.acm.org/2027/) | 2026-10-29 | ~~2026-11-05~~ | AoE | 2027-01-28 | May 17-20, 2027 | Boulder, CO, USA | Merged | ✓ | 우수 | 3 |
| [ICPE 2027](https://icpe2027.spec.org/important-dates/) | 2026-11-09 | ~~2026-11-16~~ | AoE | 2027-01-25 | May 24-28, 2027 | Gothenburg, Sweden | B | — | — | — |
| [MMSys (Round 2) 2027](https://2027.acmmmsys.org/deadlines.html) | 2026-11-12 | ~~2026-11-19~~ | AoE | 2026-12-22 | March 30 - April 2, 2027 | Ghent, Belgium | A | — | 우수 | — |
| [DSN 2027](https://dsn2027-berlin.github.io/call-for-contributions/) | 2026-11-25 | ~~2026-12-02~~ | AoE | 2027-03-18 | June 22-25, 2027 | Berlin, Germany | A | — | 우수 | 2 |
| [Middleware (Winter cycle) 2027](https://middleware-conf.github.io/2027/call-for-papers/) | 2026-11-27 | ~~2026-12-04~~ | AoE | 2027-03-29 | December 13-17, 2027 | Kyoto, Japan | A | — | 우수 | 2 |
| [OSDI 2027](https://www.usenix.org/conference/osdi27/call-for-papers) | 2026-12-01 | ~~2026-12-08~~ | America/New_York | 2027-03-16 | July 7-9, 2027 | Baltimore, MD, USA | A* | ✓ | 최우수 | 4 |
| [SIGMETRICS (Winter round) 2027](https://www.sigmetrics.org/sigmetrics2027/pages/cfp.html) | 2027-01-04 | 2027-01-11 | AoE | 2027-03-10 | June 7-10, 2027 | Atlanta, GA, USA | A* | ✓ | 최우수 | 3 |
| [ICDCS 2027](https://icdcs2027.icdcs.org/calls/call-for-research-papers/) | 2027-01-06 | 2027-01-13 | AoE | 2027-04-18 | July 5-8, 2027 | Melbourne, Australia | A | — | 우수 | 3 |
| [SIGOPS ATC 2027](https://atc.sigops.org/2027/) | — | 2027-01-19 | AoE | 2027-04-27 | June 28 - July 1, 2027 | Rennes, France | A | next tier | 최우수 | 3 |
| [HotOS 2027](https://sigops.org/s/conferences/hotos/2027/cfp.html) | — | 2027-02-01 | AoE | 2027-04-09 | May 24-26, 2027 | Burghausen, Germany | A | — | — | — |
| [CHEOPS 2027](https://cheops-workshop.github.io/) | 2027-01-29 | 2027-02-05 | AoE | 2027-03-05 | April 19, 2027 | Rabat, Morocco | — | — | — | — |
| [FAST (Spring) 2028](https://www.usenix.org/conference/fast28/call-for-papers) | — | 2027-03-16 | AoE | — | February 28 - March 1, 2028 | Seattle, WA, USA | A | next tier | 최우수 | 3 |
| [Middleware (Summer cycle) 2027](https://middleware-conf.github.io/2027/call-for-papers/) | 2027-05-28 | 2027-06-04 | AoE | 2027-09-13 | December 13-17, 2027 | Kyoto, Japan | A | — | 우수 | 2 |

### Architecture (`ARCH`)

| Conference | Abstract | Paper | Timezone | Notification | Conference dates | Venue | CORE | CSRankings | KIISE | BK21 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [DATE 2027](https://www.date-conference.com/date-2027-call-papers) | 2026-09-13 | ~~2026-09-20~~ | AoE | 2026-11-23 | March 22-24, 2027 | Dresden, Germany | A | — | 우수 | 2 |
| [FPGA 2027](https://www.isfpga.org/call-for-papers/) | 2026-10-01 | ~~2026-10-08~~ | AoE | 2026-12-08 | March 2027 | California, USA | A | — | 우수 | — |
| [ISCA 2027](https://iscaconf.org/isca2027/submit/callforpapers.php) | 2026-11-09 | ~~2026-11-16~~ | AoE | 2027-03-26 | June 5-9, 2027 | Atlanta, GA, USA | A* | ✓ | 최우수 | 4 |
| [DAC 2027](https://dac.com/2027/program/research-manuscript-submissions) | 2026-11-11 | ~~2026-11-18~~ | America/Los_Angeles | 2027-03-08 | July 11-14, 2027 | San Jose, CA, USA | A* | ✓ | 최우수 | 3 |
| [ISPASS 2027](https://ispass.org/2027/cfp/) | 2026-12-11 | ~~2026-12-18~~ | AoE | 2027-03-08 | May 9-11, 2027 | New York City, NY, USA | B | — | 우수 | 1 |
| [CF 2027](https://www.computingfrontiers.org/2027/) | 2027-01-18 | 2027-01-25 | AoE | 2027-03-15 | May 25-27, 2027 | Trento, Italy | — | — | — | — |

### ML System (`MLSYS`)

| Conference | Abstract | Paper | Timezone | Notification | Conference dates | Venue | CORE | CSRankings | KIISE | BK21 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [MLSys 2027](https://mlsys.org/Conferences/2027/Dates) | — | ~~2026-10-30~~ | America/Los_Angeles | 2027-02-28 | June 21-25, 2027 | Bellevue, WA, USA | — | — | 우수 | — |
| [EuroMLSys 2027](https://euromlsys.eu/) | — | 2027-02-10 | AoE | 2027-03-02 | April 19, 2027 | Rabat, Morocco | — | — | — | — |

### HPC (`HPC`)

| Conference | Abstract | Paper | Timezone | Notification | Conference dates | Venue | CORE | CSRankings | KIISE | BK21 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [IPDPS 2027](http://www.ipdps.org/ipdps2027/2027-call-for-papers.html) | 2026-10-01 | ~~2026-10-08~~ | AoE | 2027-02-02 | June 1-5, 2027 | Seattle, WA, USA | A | — | 우수 | 2 |
| [CCGrid 2027](https://hpcclab.org/ccgrid27-call-for-papers/) | 2026-11-24 | ~~2026-12-01~~ | AoE | 2027-02-01 | May 24-27, 2027 | Dallas-Fort Worth, TX, USA | B | — | 우수 | 1 |
| [ICS 2027](https://klab-ai3.github.io/ics2027/calls-cfp.html) | 2026-12-01 | ~~2026-12-07~~ | AoE | 2027-03-12 | June 5-8, 2027 | Atlanta, GA, USA | A | ✓ | 우수 | 2 |
| [HPDC 2027](https://hpdc.sci.utah.edu/2027/) | 2027-01-11 | 2027-01-18 | AoE | 2027-03-30 | June 7-10, 2027 | Atlanta, GA, USA | A | ✓ | 우수 | 2 |
| [SC 2027](https://sc27.supercomputing.org/program/papers/) | 2027-03-25 | 2027-04-01 | AoE | 2027-07-01 | November 14-19, 2027 | Denver, CO, USA | A | ✓ | 최우수 | 3 |

### Database (`DB`)

| Conference | Abstract | Paper | Timezone | Notification | Conference dates | Venue | CORE | CSRankings | KIISE | BK21 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [EDBT (Cycle 1) 2027](https://edbticdt2027.github.io/contents/important_dates.html) | — | ~~2026-02-04~~ | America/Los_Angeles | 2026-04-04 | April 6-9, 2027 | Lille, France | B | — | 우수 | 2 |
| [EDBT (Cycle 2) 2027](https://edbticdt2027.github.io/contents/important_dates.html) | — | ~~2026-06-10~~ | America/Los_Angeles | 2026-08-08 | April 6-9, 2027 | Lille, France | B | — | 우수 | 2 |
| [VLDB (October round) 2027](https://www.vldb.org/2027/important-dates.html) | 2026-09-25 | ~~2026-10-01~~ | America/Los_Angeles | 2026-11-15 | August 23-27, 2027 | Athens, Greece | A* | ✓ | 최우수 | 4 |
| [EDBT (Cycle 3) 2027](https://edbticdt2027.github.io/contents/important_dates.html) | — | ~~2026-10-07~~ | America/Los_Angeles | 2026-12-05 | April 6-9, 2027 | Lille, France | B | — | 우수 | 2 |
| [SIGMOD (Round 4) 2027](https://2027.sigmod.org/calls_papers_important_dates.shtml) | 2026-10-10 | ~~2026-10-17~~ | AoE | 2027-01-19 | June 13-18, 2027 | Huntington Beach, CA, USA | A* | ✓ | 최우수 | 4 |
| [VLDB (November round) 2027](https://www.vldb.org/2027/important-dates.html) | 2026-10-25 | ~~2026-11-01~~ | America/Los_Angeles | 2026-12-15 | August 23-27, 2027 | Athens, Greece | A* | ✓ | 최우수 | 4 |
| [ICDE (Round 2) 2027](https://icde2027.github.io/important-dates.html) | — | ~~2026-11-11~~ | America/Los_Angeles | 2027-02-10 | May 17-21, 2027 | Copenhagen, Denmark | A* | next tier | 최우수 | 3 |
| [DASFAA 2027](https://dasfaa2027.github.io/CallforResearchTrack/list.htm) | — | ~~2026-11-25~~ | AoE | 2027-01-25 | May 27-30, 2027 | Shenyang, China | B | — | 우수 | 1 |
| [VLDB (December round) 2027](https://www.vldb.org/2027/important-dates.html) | 2026-11-25 | ~~2026-12-01~~ | America/Los_Angeles | 2027-01-15 | August 23-27, 2027 | Athens, Greece | A* | ✓ | 최우수 | 4 |
| [PODS (Cycle 2) 2027](https://2027.sigmod.org/calls_papers_pods_research.shtml) | 2026-12-03 | ~~2026-12-10~~ | AoE | 2027-02-08 | June 13-18, 2027 | Huntington Beach, CA, USA | A* | next tier | 최우수 | 3 |
| [VLDB (January round) 2027](https://www.vldb.org/2027/important-dates.html) | 2026-12-25 | 2027-01-01 | America/Los_Angeles | 2027-02-15 | August 23-27, 2027 | Athens, Greece | A* | ✓ | 최우수 | 4 |
| [SIGMOD (Round 1) 2028](https://2028.sigmod.org/) | 2027-01-10 | 2027-01-17 | AoE | 2027-04-25 | June 17-23, 2028 | Seoul, Korea | A* | ✓ | 최우수 | 4 |
| [VLDB (February round) 2027](https://www.vldb.org/2027/important-dates.html) | 2027-01-25 | 2027-02-01 | America/Los_Angeles | 2027-03-15 | August 23-27, 2027 | Athens, Greece | A* | ✓ | 최우수 | 4 |
| [EDBT (Cycle 1) 2028](https://edbticdt.github.io/2028/edbt-call-for-papers.html) | — | 2027-02-03 | AoE | 2027-04-05 | March 28-31, 2028 | Aarhus, Denmark | B | — | 우수 | 2 |
| [VLDB (March round) 2027](https://www.vldb.org/2027/important-dates.html) | 2027-02-25 | 2027-03-01 | America/Los_Angeles | 2027-04-15 | August 23-27, 2027 | Athens, Greece | A* | ✓ | 최우수 | 4 |
| [SIGMOD (Round 2) 2028](https://2028.sigmod.org/) | 2027-04-10 | 2027-04-17 | AoE | 2027-07-28 | June 17-23, 2028 | Seoul, Korea | A* | ✓ | 최우수 | 4 |
| [EDBT (Cycle 2) 2028](https://edbticdt.github.io/2028/edbt-call-for-papers.html) | — | 2027-06-02 | AoE | 2027-08-09 | March 28-31, 2028 | Aarhus, Denmark | B | — | 우수 | 2 |
| [PODS (Cycle 1) 2028](https://2028.sigmod.org/calls/dates/) | 2027-05-26 | 2027-06-02 | AoE | 2027-08-11 | June 17-23, 2028 | Seoul, Korea | A* | next tier | 최우수 | 3 |
| [SIGMOD (Round 3) 2028](https://2028.sigmod.org/) | 2027-07-10 | 2027-07-17 | AoE | 2027-10-23 | June 17-23, 2028 | Seoul, Korea | A* | ✓ | 최우수 | 4 |
| [EDBT (Cycle 3) 2028](https://edbticdt.github.io/2028/edbt-call-for-papers.html) | — | 2027-10-06 | AoE | 2027-12-06 | March 28-31, 2028 | Aarhus, Denmark | B | — | 우수 | 2 |
| [SIGMOD (Round 4) 2028](https://2028.sigmod.org/) | 2027-10-10 | 2027-10-17 | AoE | 2028-01-23 | June 17-23, 2028 | Seoul, Korea | A* | ✓ | 최우수 | 4 |
| [PODS (Cycle 2) 2028](https://2028.sigmod.org/calls/dates/) | 2027-12-01 | 2027-12-08 | AoE | 2028-02-09 | June 17-23, 2028 | Seoul, Korea | A* | next tier | 최우수 | 3 |

### Network (`NET`)

| Conference | Abstract | Paper | Timezone | Notification | Conference dates | Venue | CORE | CSRankings | KIISE | BK21 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [IMC (Cycle 1) 2027](https://conferences.sigcomm.org/imc/2027/submission-instructions/) | 2026-11-10 | ~~2026-11-17~~ | AoE | 2027-02-25 | October 25-29, 2027 | Atlanta, GA, USA | A | ✓ | 우수 | 2 |
| [CoNEXT (December cycle) 2027](https://conferences.sigcomm.org/co-next/2027/) | 2026-11-27 | ~~2026-12-04~~ | AoE | 2027-03-31 | December 6-9, 2027 | Rio de Janeiro, Brazil | A | — | 최우수 | 3 |
| [SIGCOMM 2027](https://conferences.sigcomm.org/sigcomm/2027/submission/) | — | 2027-02-02 | AoE | — | August 8-12, 2027 | Bangkok, Thailand | A* | ✓ | 최우수 | 4 |
| [IMC (Cycle 2) 2027](https://conferences.sigcomm.org/imc/2027/submission-instructions/) | 2027-03-31 | 2027-04-07 | AoE | 2027-07-22 | October 25-29, 2027 | Atlanta, GA, USA | A | ✓ | 우수 | 2 |
| [CoNEXT (June cycle) 2027](https://conferences.sigcomm.org/co-next/2027/) | 2027-05-28 | 2027-06-04 | AoE | 2027-09-10 | December 6-9, 2027 | Rio de Janeiro, Brazil | A | — | 최우수 | 3 |

### AI (`AI`)

| Conference | Abstract | Paper | Timezone | Notification | Conference dates | Venue | CORE | CSRankings | KIISE | BK21 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [AAAI 2027](https://aaai.org/conference/aaai/aaai-27/main-technical-track-call/) | 2026-07-21 | ~~2026-07-28~~ | UTC-12 | 2026-11-30 | February 16-23, 2027 | Montréal, Canada | A* | ✓ | 최우수 | 4 |
| [ICLR 2027](https://iclr.cc/Conferences/2027/CallForPapers) | 2026-09-18 | ~~2026-09-25~~ | AoE | 2026-12-16 | April 26-30, 2027 | San Francisco, CA, USA | A* | ✓ | 최우수 | — |
| [NAACL 2027](https://2027.naacl.org/calls/main_conference_papers/) | — | ~~2026-10-12~~ | AoE | 2027-02-10 | June 1-5, 2027 | San Francisco, CA, USA | A | ✓ | 최우수 | 2 |
| [CVPR 2027](https://cvpr.thecvf.com/Conferences/2027/CallForPapers) | 2026-11-10 | ~~2026-11-16~~ | AoE | 2027-02-25 | June 20-24, 2027 | Seattle, WA, USA | A* | ✓ | 최우수 | 4 |
| [ACL 2027](https://2027.aclweb.org/calls/main/) | — | 2027-01-04 | AoE | 2027-05-07 | August 17-22, 2027 | Kyoto, Japan | A* | ✓ | 최우수 | 4 |
| [IJCAI 2027](https://2027.ijcai.org/ijcai-2027-call-for-papers-main-track/) | 2027-01-04 | 2027-01-11 | AoE | 2027-04-21 | August 7-13, 2027 | Kyoto, Japan | A* | ✓ | 우수 | 4 |
| [ICML 2027](https://icml.cc/Conferences/2027/CallForPapers) | 2027-01-14 | 2027-01-22 | AoE | 2027-05-03 | July 31 - August 6, 2027 | Rio de Janeiro, Brazil | A* | ✓ | 최우수 | 4 |
| [ICCV 2027](https://iccv.thecvf.com/Conferences/2027/Dates) | 2027-03-04 | 2027-03-11 | AoE | 2027-06-09 | October 3-7, 2027 | Hong Kong | A* | ✓ | 최우수 | 4 |
<!-- END conference-table -->

### Not yet listed

52 conferences are tracked but have no open entry — either their next CFP is not out, or every
round of their 2027 edition has closed and the next edition has not opened. They live in
[`_data/watchlist.yml`](_data/watchlist.yml) with the page to confirm against and what is known so
far. Several have announced a venue and dates while withholding deadlines:

| Conference | Known as of 2026-12-26 |
| --- | --- |
| SOSP 2027 | Vancouver, Canada, November 30 - December 3, 2027. Submission site up, no dates. |
| Euro-Par 2027 | Groningen, the Netherlands, August 23-27, 2027. Site up, no call yet. |
| ICPP 2027 | Sapporo, Japan, September 13-17, 2027. "Call for Papers coming soon." |
| NSDI '28 | Hyatt Regency Santa Clara, May 9-11, 2028. |
| FAST '28 (Fall) | Grand Hyatt Seattle, February 28 - March 1, 2028. The Spring deadline is listed above; the preliminary call's Fall deadline could not be read from here (trackers say 2027-09-07). |
| PODC 2027 | Reykjavik University, Iceland, June 21-25, 2027. Call posted; its deadlines could not be read from here. |
| CLUSTER 2027 | Rennes, France, September 21-24, 2027. Site up, no call yet. |
| RTSS 2027 | Naples, Italy, November 30 - December 3, 2027. Deadlines TBD. |
| ESWEEK 2027 | Long Beach, CA, October 10-15, 2027 (EMSOFT, CASES, CODES+ISSS). "CFP coming soon." |
| EMNLP 2027 | Mexico or Central America, tentatively early November 2027 (hybrid). |
| NeurIPS 2027 | "Europe" — no city or dates yet. |
| CVPR 2028 | San Antonio, TX; no dates yet. |

The rest have nothing announced for their next edition:

- **System**: SoCC, APSys, CLOUD, MASCOTS, SYSTOR, VEE, HotStorage, DIMES, PLOS, and the
  next EuroSys, MMSys, SenSys and RTAS
- **Architecture**: MICRO, ASPLOS, HPCA, PACT, IISWC, ICCAD, ISLPED,
  NVMSA, GPGPU, HiPEAC, and the next ISCA, DAC, DATE and FPGA
- **HPC**: PPoPP, and the next IPDPS
- **ML System**: the next MLSys
- **Database**: BigData, CIDR (2028), and the next ICDE
- **Network**: HotNets
- **AI**: ICLR (2028), ECCV (2028), NAACL, AAAI (2028)

EMSOFT, CASES and CODES+ISSS share one set of deadlines through Embedded Systems Week, so they
will open together. DIMES and PLOS are SOSP workshops, CHEOPS is a EuroSys workshop, and GPGPU
has recently run with ASPLOS — each opens once its host conference picks its workshops.

> **Why this repo waits for the official page.** Before ISCA 2027's CFP went up on 2026-10-08,
> third-party trackers were showing four different deadlines for it: 11-17, 11-22, 11-26, and an
> abstract on 11-10. The real ones are **abstract 11-09, paper 11-16**. Every one of the guesses
> was late, and the most widely copied (11-17, ISCA 2026's date plus a year) would have had people
> submitting a day after the cutoff.

> A conference site is often a GitHub Pages site whose source is a public repository, and search
> engines index those badly. ICS 2027's CFP was up for weeks while three separate searches for it
> came back empty; reading `KLab-AI3/klab-ai3.github.io` found it immediately. When a search turns
> up nothing, look for the site's repository.

## Weekly check

`.github/workflows/check-updates.yml` runs every Monday and compares this repository against the
[ccf-deadlines](https://github.com/ccfddl/ccf-deadlines) community dataset. When something looks
worth a look it opens (or comments on) an issue labelled `deadline-check`, listing:

- **NEW** — a watched conference now has an upcoming deadline upstream, so its CFP may be out
- **CHANGED** — a date here and upstream disagree for the same round
- **EXPIRED** — a deadline here has closed and no other round of that conference is open

**It never edits the data.** That dataset has been wrong by a day for four of the entries here
(IPDPS, DAC, DSN, CCGrid), and it does not carry timezones reliably — EDBT's deadline is 5 pm
Pacific, which read as AoE would be twelve hours late. So the check only produces a list to confirm
against each conference's own CFP page, by hand or by asking an agent to.

Run it yourself with:

```bash
python3 scripts/check_updates.py                     # clones the dataset
python3 scripts/check_updates.py --dataset ../ccf-deadlines --format markdown
```

> Note: USENIX ATC ended with the 2025 edition; ACM SIGOPS now runs it as **SIGOPS ATC**.

## Expected deadlines

`scripts/expected.py` writes [`_data/expected.yml`](_data/expected.yml). For every conference on
the watchlist it takes the most recent edition whose deadlines have all passed, moves each round
forward one year, and keeps the rounds that are still ahead. The base is always the previous
edition's **original** deadline, never an extension: the ccf-deadlines dataset often records the
extended date, which would make an estimate run late, so a table in the script overrides it with
the original from the official call. On 2026-10-28 every base was checked against the previous
edition's call; eleven dataset dates turned out to be extensions or the wrong timezone (ICDCS,
GPGPU, CF, ISLPED, Euro-Par, CLOUD, PACT, CLUSTER, SYSTOR, RTSS, HotStorage) and were replaced.
The same table covers series the dataset does not track. NVMSA rests on an aggregator's
listing because its official page could not be read; PLOS (no deadline found)
and VEE (last held in 2022) get no estimate. ICCV and ECCV run every other year, so their
estimates move the last deadline forward two years; NAACL meets irregularly and gets none. For
ACL-family conferences (EMNLP) the base is the ACL Rolling Review submission deadline, not the
later commitment deadline.

Treat them as "roughly when", never as a date to plan a submission around: conferences move their
deadlines by days or weeks from year to year, and the dataset itself is sometimes a day off. Once a
real CFP is out, its entry goes in `_data/conferences/`, the conference leaves the watchlist, and
re-running the script drops the estimate; `scripts/validate.py` fails if an estimate and a real
entry exist for the same conference and year.

```bash
python3 scripts/expected.py                 # clones the dataset
python3 scripts/expected.py --dataset ../ccf-deadlines
```

## Rankings

Each conference carries up to four badges on the site, from
[`_data/rankings.yml`](_data/rankings.yml):

| Badge | Meaning | Source |
| --- | --- | --- |
| **CORE A\* / A / B / C** | ICORE2026 rank. Some venues get a non-letter category instead — *National* (NSDI, HotNets, SYSTOR), *journal* (EMSOFT, CASES and CODES+ISSS, whose papers appear in ACM TECS), or *merged* (SenSys, now combined with IPSN and IoTDI). | [ICORE portal](https://portal.core.edu.au/conf-ranks/) |
| **CSRankings** | Counted by CSRankings by default. A dashed **next tier** badge means the venue counts only when CSRankings' next-tier box is ticked: HPCA, EuroSys, FAST, ICDE, PODS and USENIX ATC. | [`emeryberger/CSrankings`](https://github.com/emeryberger/CSrankings) — `util/csrankings.py`, `src/config.ts` |
| **KIISE 최우수 / 우수** | 한국정보과학회 2024 우수학술대회 목록. | [KIISE 2024 목록 (PDF)](https://www.kiise.or.kr/TopConferences/data/SW%EB%B6%84%EC%95%BC%EC%9A%B0%EC%88%98%ED%95%99%EC%88%A0%EB%8C%80%ED%9A%8C%EB%AA%A9%EB%A1%9D_2024.pdf) |
| **BK21 IF 1–4** | 인정 IF in the BK21 Computer Science 우수국제학술대회 목록 — the BK21플러스 list (applied from 2018-03-01) that 4단계 BK21 departments still use. IF 4 is shown filled. | [KIISE BK21플러스 목록 (PDF)](http://www.kiise.or.kr/TopConferences/data/BK21%ED%94%8C%EB%9F%AC%EC%8A%A4%EC%82%AC%EC%97%85_CS%EB%B6%84%EC%95%BC_%EC%9A%B0%EC%88%98%EA%B5%AD%EC%A0%9C%ED%95%99%EC%88%A0%EB%8C%80%ED%9A%8C%EB%AA%A9%EB%A1%9D_2018.pdf) |

A missing badge means the venue is not on that list. A few things worth knowing:

- **NSDI** has no letter rank in ICORE2026 — it is filed as *National: USA*, which comments on the
  portal page dispute. It is still a main CSRankings venue and KIISE 최우수.
- **SIGOPS ATC** shows USENIX ATC's rankings (CORE A, CSRankings next tier, KIISE 최우수). None of
  the three lists has said yet whether that carries over to the SIGOPS-run conference.
- **BK21** scores USENIX venues differently from KIISE: OSDI and NSDI are IF 4 but FAST and
  USENIX ATC are 3, and EuroSys is 2 though KIISE lists it 최우수. Newer venues (MLSys, CIDR,
  BigData, HotOS, FPGA, ICPE, ...) are not on the 2018 list at all.
- ICORE2026 moved several systems venues: DAC and MICRO are now A\*, DATE went up to A, while RTSS
  went down to A, EDBT to B and CLUSTER to C. PPoPP has been B since 2023.

These lists change on their own schedules, so they are not part of the weekly CFP check. Re-check
them when a new ICORE edition (next expected 2028-2029), a new KIISE or BK21 list, or a CSRankings venue
change is announced. `scripts/validate.py` fails if a tracked conference has no row in
`rankings.yml`, so adding a conference means deciding how it is ranked.

## Acceptance history

Each conference's detail page (click its name on the front page) has a chart of its last ten years
(2017–2026): **submissions as bars on the left axis** and **acceptance rate as a line on the
right axis**. The rate axis is fixed at 0–60% for every conference, so lines can be compared
across rows; only the submissions axis scales per conference. A missing year is a gap, not a
zero. Where the only official source publishes a percentage without counts (Middleware's
history page, for one), that year is a point on the line with no bar. Hovering a year shows its numbers, and below the chart the same data is
listed as a table with a link to the source of each year.

The data is [`_data/acceptance.yml`](_data/acceptance.yml), merged from two public datasets and
then filled year by year from the documents themselves:

- [`emeryberger/csconferences`](https://github.com/emeryberger/csconferences), used first, with
  every round of a multi-round conference summed into its year
- [`ccfddl/ccf-deadlines`](https://github.com/ccfddl/ccf-deadlines) `accept_rates/`, filling
  the years and conferences csconferences lacks, each row with its own source link
- for years neither had, proceedings front matter, PC chairs' messages, ACM DL acceptance
  tables, official programs, steering-committee history pages and the conference's HotCRP front
  page, each row linking its document
- for 2017 only, Frachtenberg's [`sysconf`](https://github.com/eitanf/sysconf) dataset of that
  year's systems conferences, where nothing first-party turned up

Where both had the same year and disagreed — 14 cases — the value backed by the more official
document was kept (PC chairs' message or proceedings front matter first); the file header lists
each decision. 77 of the 80 tracked conferences have at least one year (524 conference-years, 15 of them rate only); 33 have nine or ten of the ten years. The eleven AI conferences come from the same two datasets; the file header explains how their disagreements (ACL and EMNLP counting long papers only or long and short, ICLR 2026 total submissions) were settled.
Every conference with a confirmed (non-expected) deadline on the front page has some. No usable figures were found for PLOS, NVMSA and HiPEAC (whose papers are counted by ACM TACO, not per conference).

## Adding or updating a conference

1. Confirm the date on the conference's own CFP page. Third-party deadline aggregators are often
   off by a day — several entries here had to be corrected against the official pages.
2. Edit the file under `_data/conferences/` named after the **conference year**, not the submission
   year (`2027.yml` holds a deadline in December 2026 for a conference held in July 2027).
3. One entry per deadline. A conference with several rounds gets several entries
   (`EuroSys (Fall)`, `SIGMOD (Round 4)`, …), each with its own unique `id`.
4. Keep the file ordered: entries are grouped under the `# Category ---` banners by the **first**
   tag in `sub`, and sorted by paper deadline within a group. A conference with two tags
   (`sub: [ SYS, NET ]`) lives in the section of the first one and still shows up under both
   filters on the site.

```yaml
- title: OSDI                              # short name shown in the list
  year: 2027                               # conference year
  id: osdi27                               # unique, lower case; used in URLs and CSS ids
  full_name: USENIX Symposium on Operating Systems Design and Implementation
  link: https://www.usenix.org/conference/osdi27/call-for-papers   # the page the date came from
  abstract_deadline: "2026-12-01 17:59:59" # omit when the CFP has no abstract deadline
  deadline: "2026-12-08 17:59:59"
  timezone: America/New_York               # AoE, UTC, UTC-4, PST, or an IANA name
  place: Baltimore, MD, USA
  date: July 7-9, 2027                     # conference dates, free text
  sub: [ SYS ]                             # categories, see _data/types.yml
  # note: ...                              # optional free text under the entry
```

Use an IANA timezone (`America/New_York`, `America/Los_Angeles`) rather than a fixed offset when
the CFP says something like "5pm Pacific" — the offset changes with daylight saving and a fixed
`UTC-7` will be an hour off for half the year.

5. Validate before opening a pull request:

```bash
python3 scripts/validate.py
```

To add a category, edit `_data/types.yml` — the filter dropdown and the tag colors are generated
from it.

## Scripts

```bash
python3 scripts/validate.py                 # schema, unique ids, categories, timezones, date formats
python3 scripts/upcoming.py                 # every open deadline, soonest first
python3 scripts/upcoming.py --days 60 --sub SYS
python3 scripts/upcoming.py --all           # include deadlines that have already closed
python3 scripts/upcoming.py --markdown      # the table in "What's covered" above
python3 scripts/check_updates.py            # what the weekly check would report
python3 scripts/expected.py                 # regenerate the expected (estimated) deadlines
```

## Local development

```bash
bundle install
bundle exec jekyll serve
# http://127.0.0.1:4000/cs-system-conf-deadline/
```

The site is built and deployed by `.github/workflows/pages.yml` on every push to the default
branch (plain Jekyll, so the plugin in `_plugins/` runs). `.github/workflows/validate.yml` runs the
data validator on pull requests.

## Calendar export

Every deadline (including abstract deadlines) is published as an iCalendar feed at
`/cs-system-conf-deadline/deadlines.ics`, generated from the same YAML by `_layouts/calendar.ics`.
Subscribe to it rather than copying dates by hand.

## License

MIT — see [LICENSE](LICENSE). Original copyright Abhishek Das and Jinwoo Hwang.
