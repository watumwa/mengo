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
