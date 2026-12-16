# Photography sources and placement policy

The site uses **authentic documentary photographs** with accurate, subject-specific captions. The core client-supplied collection is stored in `public/images/client/`; the Mengo Chamber inauguration photograph is stored at `public/images/mengo-board-inauguration.jpeg`.

## Source distinctions

- **Client-supplied photographs:** the business, cultural and community images under `public/images/client/`, the leadership portraits, the Kabaka's Palace hero photograph, and the Chamber inauguration image. These illustrate the depicted organisation or activity; they do **not** imply that the depicted people are Chamber members or that the Chamber organised the activity.
- **Wikimedia Commons photograph:** [Twekobe.jpg](https://commons.wikimedia.org/wiki/File:Twekobe.jpg), photographed by Kateregga1 on 30 September 2017, licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The History & Heritage page uses the original composition at 1280 × 720, credits the author and links the licence. It replaces the former gate-obscured `buganda-royal-palace.jpg`, which is retained in the repository's history.
- **Externally hosted credited documentary images:** the Bulange heritage imagery and the source news photograph have their own attribution and should be retained only when the credited source remains accessible.
- Confirm publication permission for all client-provided photos before final client launch; having the files does not itself demonstrate licensing or subject consent.

## Placement rules

1. Choose a photo by its **actual subject**, not merely to fill a section. Never relabel an external organisation's event as a Chamber programme.
2. The homepage's featured carousel, mandate montage and community-gallery cards should not reuse the same photograph. The production build runs `npm run check:photos` to enforce this.
3. The About page prioritises an actual Chamber image. Trading, agriculture, heritage, education and community pages use photographs matching their own topic.
4. Reuse is acceptable where the same story is shown in a preview and full article, or when a photograph genuinely illustrates two separate pieces of content. Do not repeatedly use a small selection when better originals are available.
5. Add new photographs in `public/images/client/` and register their source, factual alt text and preferred crop in `app/realPhotos.ts`. Avoid generic stock or AI-generated substitutes when the client has supplied an appropriate original.

## Heritage destination directory
The directory uses the Buganda Heritage and Tourism Board, Kabaka Foundation's seven Kabaka’s Trail sites, the official Kingdom royal tombs page, KCCA tourism portal and UNESCO. It is a curated directory, not an exhaustive inventory of every sacred site. New external Commons images are credited on each card, linked to their original file and licence. Images are fitted to frames; no unlicensed stock is used.
- Kabaka’s Lake (Ennyanja ya Kabaka): [Kabaka's Lake 2.jpg](https://commons.wikimedia.org/wiki/File:Kabaka's_Lake_2.jpg), Kateregga1, CC BY-SA 4.0.
- Kasubi Royal Tombs: [Royal Kasubi tombs in Kampala.jpg](https://commons.wikimedia.org/wiki/File:Royal_Kasubi_tombs_in_Kampala.jpg), Samson Ssemakadde, CC0 1.0.
- Lubiri & Twekobe Palace: [Twekobe.jpg](https://commons.wikimedia.org/wiki/File:Twekobe.jpg), Kateregga1, CC BY-SA 4.0.
- Bulange: [Bulange Mengo.jpg](https://commons.wikimedia.org/wiki/File:Bulange_Mengo.jpg), Alvinategyeka, CC BY-SA 4.0.
- Wamala Royal Tombs: [Wamala's tombs.jpg](https://commons.wikimedia.org/wiki/File:Wamala's_tombs.jpg), Kateregga1, CC BY-SA 4.0.
- Ssezibwa Falls: [Ssezibwa Falls, Mukono District, Uganda.jpg](https://commons.wikimedia.org/wiki/File:Ssezibwa_Falls%2C_Mukono_District%2C_Uganda.jpg), Ssemmanda will, CC BY-SA 4.0.
- Katereke Prison Ditch: [Kalema's Komera katereke prison ditch in Nsangi, Uganda.jpg](https://commons.wikimedia.org/wiki/File:Kalema's_Komera_katereke_prison_ditch_in_Nsangi%2C_Uganda.jpg), Jim Joel, CC BY-SA 4.0.
Sites without verified photo permissions use text and official source links, pending suitable images. Confirm access and photo permissions with custodians.

## Schools and Kingdom institutions
The institution directory uses neutral sector icons and retains the existing contextual photographs on the page. Individual campus photography and institutional logos were not imported from third-party websites without permission. Directory information is based on the Kingdom agency list, BICUL subsidiaries and official Kingdom secondary school and KEF reports. KEF participation is not presented as legal ownership or a current funding guarantee.

## Individual institution photographs
Images now appear within existing directory cards. The MRU Kirumba photograph has a verified CC BY-SA 4.0 licence; the original file and licence are linked. Five additional online photographs are externally linked to the respective institution's published source; these are credited but reuse permission is not established. Obtain approval before final public launch or remove/replace them. Five matching photographs from the client collection retain contextual captions; confirm client publication permission. Failed external images are hidden gracefully, and unmatched entries remain text/icon-based. No stock or AI-generated substitutes.
- Muteesa I Royal University: School of Engineering main block at Kirumba campus, Masaka. [Source](https://commons.wikimedia.org/wiki/File:Muteesa_I_Royal_University's_School_of_Engineering_main_block_at_Kirumba_Campus._The_School_of_Engineering_is_located_at_the_main_campus_in_Kirumba-Masaka_due_to_its_history_of_having_been_a_Technical_School_with_the_required_facilities.jpg).
- Buganda Royal Institute of Business and Technical Education (BRIBTE): Campus courtyard and academic block during a Buganda Royal Institute event. [Source](https://x.com/BRoyalInstitute).
- Lubiri Nnaabagereka Nursery and Primary School: Landscaped compound at Lubiri Nabagereka Primary School. [Source](https://lubirinabagerekaps.com/?nav=activities&story=11).
- Lubiri High School — Mengo Campus: Signposted entrance to Lubiri High School, Mengo. [Source](https://lubirihighschoolmengo.ac.ug/about-us/).
- Lubiri High School — Buloba Campus: Nnamasole Sarah building at Lubiri High School Buloba during school assembly. [Source](https://x.com/LubiriHighSch/status/1619873498318647298).
- Metropolitan International University: Entrance to Metropolitan International University. [Source](https://miu.ac.ug/).
- Buganda Broadcasting Service (BBS Terefayina): Panel at the BBS Business Forum. Chamber-supplied photograph.
- Central Broadcasting Service (CBS FM): Community gathering at CBS Enkuuka. Chamber-supplied photograph.
- Nnabagereka Development Foundation: Panel at the Nnaabagereka Ekisaakaate programme. Chamber-supplied photograph.
- CBS PEWOSA Programme: Agribusiness demonstration at a CBS PEWOSA programme. Chamber-supplied photograph.

## Agricultural sector photographs
Four photographs sourced from Wikimedia Commons are displayed in the existing Economic Sectors page, with specific descriptions, source and licence links, and indication of cropping. Kireka and Lake Victoria photographs are geographically identified; maize is labelled Uganda rather than a specific Ssaza. The existing Mwanyi Terimba export image is retained as supplied contextual imagery. Agriculture information is based on the Kingdom ministry mandate and national MAAIF enterprise guidance; listed opportunities are illustrative rather than approved projects.
- Coffee & matooke (Emmwanyi n'Emmere): Coffee and Banana Plantations in Kireka ,Kampala Uganda.jpg, Catherine Awidi, CC BY 4.0.
- Food crops & horticulture: Maize garden 1.jpg, Denis kasozi, CC BY 4.0.
- Livestock, dairy & poultry: Urban Livestock Farming 01.jpg, Ssemmanda will, CC BY-SA 4.0.
- Fisheries & aquaculture (Obuvubi): Fishermen pulling in the nets to get the catch 01.jpg, Ssemmanda will, CC BY-SA 4.0.

## Media and communications profiles
CBS and BBS retain their supplied contextual event photographs; K2 uses the supplied K2 event photograph already catalogued in realPhotos. Official CBS, BBS, K2 and Kingdom ministry pages support the service descriptions and outbound links. The CBS frequencies and BBS Media Lab are nested services, not separate corporate entities. The Buganda Media Centre is listed under Kingdom communications, not as an independent broadcaster. No additional studio or Media Centre image was imported because suitable verified reuse rights were not established.

### Media imagery revision
Replaced the generic CBS and BBS event photos with the official CBS Lumamyo studio photograph and a BBS published programme still. K2 uses its official Airtel partnership artwork. Buganda Media Centre uses a watermarked documentary photograph republished by Mulengera News, not a purported photograph of its offices. Gambuuze Online is an additional agency identified by the Kingdom's information ministry, with its 2025 special edition cover sourced from Buganda UK. All five linked publisher assets carry source credits; reuse permissions have not been established, so confirm them before formal public launch. The BBS Media Lab promotional graphic was not used because its photographic authenticity was uncertain. Client event photographs remain in the existing collection.
- Central Broadcasting Service (CBS FM): Participants and microphones in the CBS Lumamyo studio during the Entanda ya Buganda launch, 9 November 2026. [Source](https://cbsfm.ug/public/news/entanda-ya-buganda-2026-egyiddwako-akawuuwo-nga-09-november).
- Buganda Broadcasting Service (BBS Terefayina): BBS Terefayina presenter and guest on a branded television studio set. [Source](https://x.com/bbstvug/highlights).
- K2 Telecom: Official Airtel and K2 Telecom partnership branding. [Source](https://k2telecom.ug/).
- Buganda Media Centre: Formal meeting photograph bearing the Buganda Media Centre emblem. [Source](https://mulengeranews.com/segona-dares-nup-foot-soldiers-i-cant-be-sorry-for-being-oweekitiibwawearing-nice-suits-being-an-eloquent-english-speaker/).
- Gambuuze Online: Gambuuze special edition celebrating the Kabaka's seventieth birthday in April 2025. [Source](https://www.bugandauk.com/en/news/buganda-news/the-kabakas-journey-at-70).


## December 2026 photographic art direction

The 31 client originals were individually reviewed for subject, aspect ratio and composition. The public photo gallery at `/media-gallery` contains 30 retained client photographs plus the Chamber inauguration photograph, grouped by trade, institutions, heritage and community. The gallery is an archive, not decorative duplication. The site's prebuild photo audit limits each catalogued photo to two distinct editorial components outside that archive and rejects uncatalogued local JPEGs.

| Section | Lead image and editorial purpose |
| --- | --- |
| Home | Static Bulange landmark; authentic Chamber inauguration; Buganda CEOs Retreat session (business engagement); BBS forum and PEWOSA nursery (story previews) |
| About / Leadership | Chamber inauguration is featured on Home and About; leadership features authentic portraits only, with missing portraits displayed as name and role and a link to the gallery |
| Strategy | CEO retreat group; the speech remains available in the gallery |
| Economy / Sectors | Authentic Kasubi market and coffee roastery imagery, PEWOSA seedlings; export container shown in its original portrait orientation |
| Membership / Services | Rexba enterprise team and institutional visit; contextual images not claims of membership |
| Centres / Commercial centres | Masaka commercial street and Owino Market, with original market-stall photo for local trading context |
| Investment / Opportunities | Kampala skyline, portrait-oriented coffee export evidence, and market stalls |
| Kingdom / History | Real palace imagery and Lukiiko budget session; Twekobe on History; clan heads and institutional heritage |
| Kingdom leadership | Royal portraits, Nnaabagereka programme image, Lukiiko, ceremonial procession |
| Institutions | Education ceremony, K2 Telecom launch, Ekisaakaate panel |
| Culture & tourism | Credited dance photograph, royal cultural performance, religious and community gatherings; individually sourced heritage destinations |
| Community achievements | Kabaka Birthday Run, youth and Oluwalo community photographs |

Keep the exact wording of documentary captions factual. Use a text-only treatment where no meaningful approved photograph exists, especially publications, forms and utilities. Prefer the original client-provided picture to stock imagery; obtain high-resolution original portraits for the two missing board members and the original China Henan Chamber event photographs before adding that event. Never publish a screenshot from social media as an original photograph. Preserve author and licence links for public-source images, and confirm client-supplied publication rights before launch.

The previously used Mwanyi Terimba product portrait has been retired from the public website at the client's request. The homepage trade feature uses the client-supplied Buganda CEOs Retreat session instead. No substitute street-market image was added. The Mwanyi Terimba institution entry remains available without its own photo pending an appropriate approved replacement.
