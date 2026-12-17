export type ChamberPhoto = {
  src: string;
  alt: string;
  position?: string;
  fit?: "cover" | "contain";
  fallbackSources?: string[];
  credit?: { author: string; source: string; license: string; licenseUrl: string };
  sourceCredit?: { label: string; href: string };
};

export const busimbiHealthCentreArticle = "https://mengohospital.org/buganda-kingdom-hands-over-kabaka-edward-muteesa-ii-health-center-iv-in-busiimbi-mityana/";

/*
 * Original client-supplied and credited public photographs. Contextual Buganda
 * images must not be represented as photographs of Chamber programmes or members.
 */
export const realPhotos = {
  // Dedicated Contact-page photo; original by Jim Joel, resized and encoded
  // for web delivery under the original CC BY-SA 4.0 license.
  bulangeContact: {
    src: "/images/heritage/bulange-contact.webp",
    alt: "Bulange, the administrative headquarters of the Buganda Kingdom, Mengo",
    position: "center 52%",
    credit: { author: "Jim Joel", source: "https://commons.wikimedia.org/wiki/File:Bulange,_royal_seat_of_the_Buganda_Kingdom_photo_by_Jim_Joel.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  bulange: {
    src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Bulange_Mengo.jpg?width=1600",
    alt: "Bulange, the administrative headquarters of Buganda Kingdom, by Alvinategyeka (2020), CC BY-SA 4.0",
    position: "center",
    credit: { author: "Alvinategyeka", source: "https://commons.wikimedia.org/wiki/File:Bulange_Mengo.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  palace: {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/07/The_Buganda_Kingdom_royal_Palace_in_Mengo%2C_Kampala.jpg",
    alt: "The royal palace building at Mengo, Kampala, photographed by Samson Ssemakadde (CC0)",
    position: "center 45%",
  },
  heritage: {
    src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Buganda_kingdom_Clan_heads_meeting_in_Bulange_Mmengo%2C_Kampala.09.jpg?width=1600",
    alt: "Buganda Kingdom clan heads meeting at Bulange, by Samson Ssemakadde (2025), CC0",
    position: "center",
  },
  kabakaPortrait: {
    src: "/images/leadership/kabaka.jpg",
    alt: "His Majesty the Kabaka of Buganda, Ronald Muwenda Mutebi II",
    position: "center",
    fit: "contain",
  },
  kabakaPalaceHero: {
    src: "/images/leadership/kabakas-palace.jpeg",
    alt: "The Kabaka's Palace in Mengo",
    position: "right 50%",
  },
  katikkiroPortrait: {
    src: "/images/leadership/katikkiro-of-buganda.jpg",
    alt: "Portrait of Owek. Charles Peter Mayiga, Katikkiro of Buganda",
    position: "center 22%",
    fit: "contain",
  },
  chamberChairKiyimba: {
    src: "/images/leadership/chamber/john-fred-freeman-kiyimba.webp",
    alt: "Portrait of Omuk. John Fred Freeman Kiyimba, Chairman of Mengo Chamber of Commerce",
    position: "center 22%",
  },
  chamberMemberRobertNsereko: {
    src: "/images/leadership/chamber/robert-nsereko.jpg",
    alt: "Portrait of Omuk. Robert Nsereko, Mengo Chamber of Commerce board member",
    position: "center 22%",
  },
  chamberMemberSarahSsemanda: {
    src: "/images/leadership/chamber/sarah-kironde-ssemanda.jpg",
    alt: "Portrait of Omuk. Sarah Kironde Ssemanda, Mengo Chamber of Commerce board member",
    position: "center 20%",
  },
  chamberMemberMusaMugere: {
    src: "/images/leadership/chamber/musa-mugere.jpg",
    alt: "Portrait of Muk. Mugere Musa, Mengo Chamber of Commerce board member",
    position: "center 22%",
  },
  budgetAssembly: {
    src: "/images/client/buganda-budget-assembly.jpg",
    alt: "Buganda Lukiiko members seated during a budget reading",
    position: "center 52%",
  },
  budgetAddress: {
    src: "/images/client/buganda-budget-address.jpg",
    alt: "A speaker delivering the Buganda budget address in the Lukiiko",
    position: "center 35%",
  },
  ceoRetreatGroup: {
    src: "/images/client/buganda-ceo-retreat-group.jpg",
    alt: "Participants in a group photograph at the Buganda CEOs Retreat",
    position: "center 44%",
  },
  ceoRetreatSession: {
    src: "/images/client/buganda-ceo-retreat-session.jpg",
    alt: "A speaker addressing participants at the Buganda CEOs Retreat",
    position: "center 40%",
  },
  lukiikoAssembly: {
    src: "/images/client/buganda-lukiiko-assembly.jpg",
    alt: "Members seated in the Buganda Lukiiko",
    position: "center 52%",
  },
  lukiikoSession: {
    src: "/images/client/buganda-lukiiko-session.jpg",
    alt: "A formal session in the Buganda Lukiiko",
    position: "center 45%",
  },
  womenCelebration: {
    src: "/images/client/buganda-women-celebration.jpg",
    alt: "Women attending a Buganda Women's Day celebration",
    position: "center 50%",
  },
  royalCeremony: {
    src: "/images/client/buganda-royal-ceremony.jpg",
    alt: "A ceremonial procession during a Buganda Royal event",
    position: "center 48%",
  },
  youthInitiative: {
    src: "/images/client/buganda-youth-initiative.jpg",
    alt: "Young people and leaders gathered at a Buganda youth initiative",
    position: "center 48%",
  },
  bikaTournament: {
    src: "/images/client/buganda-bika-tournament.jpg",
    alt: "Teams and supporters gathered at a Buganda Bika tournament",
    position: "center 50%",
  },
  masazaCup: {
    src: "/images/client/buganda-masaza-cup.jpg",
    alt: "Team jersey presentation at the Buganda Masaza Cup launch",
    position: "center 42%",
  },
  muslimDinner: {
    src: "/images/client/buganda-muslim-dinner.jpg",
    alt: "Guests seated at a Buganda Muslim community dinner",
    position: "center 48%",
  },
  oluwaloCeremony: {
    src: "/images/client/buganda-oluwalo-ceremony.jpg",
    alt: "Participants during a presentation at an Oluwalo event",
    position: "center 45%",
  },
  ekisaakaatePanel: {
    src: "/images/client/nnaabagereka-ekisaakaate-panel.jpg",
    alt: "Panel at the Nnaabagereka Ekisaakaate programme",
    position: "center 43%",
  },
  birthdayRunLaunch: {
    src: "/images/client/kabaka-birthday-run-launch.jpg",
    alt: "Group on stage at the launch of the Kabaka Birthday Run",
    position: "center 43%",
  },
  coffeeContainer: {
    src: "/images/client/mwanyi-export-container.jpg",
    alt: "Coffee sacks and a worker at an export container",
    position: "center",
    fit: "contain",
  },
  businessForum: {
    src: "/images/client/bbs-business-forum.jpg",
    alt: "Panelists taking part in the BBS Business Forum",
    position: "center 45%",
  },
  marketStalls: {
    src: "/images/client/rexba-market.jpg",
    alt: "A market passage with stalls and goods for sale",
    position: "center",
  },
  enterpriseGroup: {
    src: "/images/client/rexba-enterprise-team.jpg",
    alt: "A group of business people outside the Rexba Ltd premises",
    position: "center 46%",
  },
  birthdayRun: {
    src: "/images/client/kabaka-birthday-run.jpg",
    alt: "Large crowd participating in the Kabaka Birthday Run",
    position: "center 52%",
  },
  birthdayRunGroup: {
    src: "/images/client/kabaka-run-team.jpg",
    alt: "Group in Kabaka Birthday Run shirts standing in front of an event banner",
    position: "center 65%",
  },
  culturalPerformance: {
    src: "/images/client/royal-cultural-performance.jpg",
    alt: "Performers in traditional attire at a cultural celebration",
    position: "center 50%",
  },
  ekisaakaate: {
    src: "/images/client/nnaabagereka-ekisaakaate.jpg",
    alt: "Woman standing beside an Ekisaakaate display",
    position: "center",
  },
  pewosaAgriculture: {
    src: "/images/client/cbs-pewosa-agriculture.jpg",
    alt: "People inspecting seedlings at a CBS PEWOSA agribusiness demonstration",
    position: "center",
  },
  essuubiCommunity: {
    src: "/images/client/essuubi-community.jpg",
    alt: "People holding a publication at an Essuubi Lyo Zambogo office",
    position: "center",
  },
  enkuuka: {
    src: "/images/client/cbs-enkuuka-community.jpg",
    alt: "Community gathering at CBS Enkuuka",
    position: "center 55%",
  },
  k2Launch: {
    src: "/images/client/k2-telecom-launch.jpg",
    alt: "Group photograph in front of a red Kibuga event backdrop",
    position: "center 43%",
  },
  educationCelebration: {
    src: "/images/client/muteesa-community-graduation.jpg",
    alt: "Graduates celebrating at an education ceremony",
    position: "center",
  },
  institutionVisit: {
    src: "/images/client/rex-institution-visit.jpg",
    alt: "Group during a visit to an institutional office",
    position: "center",
  },
  pewosaEnterprise: {
    src: "/images/client/cbs-pewosa-enterprise.jpg",
    alt: "People taking part in a CBS PEWOSA programme event",
    position: "center",
  },
  chamberInauguration: {
    src: "/images/mengo-board-inauguration.jpeg",
    alt: "Mengo Chamber of Commerce inauguration group photograph",
    position: "center 40%",
  },
  masazaMap: {
    src: "/images/buganda-amasaza-map.jpg",
    alt: "Map illustrating Buganda traditional counties",
    position: "center",
    fit: "contain",
  },
  palaceLocal: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Twekobe.jpg/1280px-Twekobe.jpg",
    alt: "Frontal photograph of Twekobe Palace in Mengo, with its central dome and gardens, by Kateregga1 (CC BY-SA 4.0)",
    position: "center",
  },
  heroKigandaDance: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Kiganda_traditional_dance_during_a_buganda_function7.jpg/1280px-Kiganda_traditional_dance_during_a_buganda_function7.jpg",
    alt: "Kiganda traditional dance at a cultural gathering in Mawokota",
    position: "center 58%",
    credit: { author: "Samson Ssemakadde", source: "https://commons.wikimedia.org/wiki/File:Kiganda_traditional_dance_during_a_buganda_function7.jpg", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
  heroLukaya: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Rice_Plantation_in_Lukaya%2C_Masaka_District.jpg/1280px-Rice_Plantation_in_Lukaya%2C_Masaka_District.jpg",
    alt: "Rice fields along the Kampala–Masaka highway at Lukaya",
    position: "center 70%",
    credit: { author: "Emma Oruk", source: "https://commons.wikimedia.org/wiki/File:Rice_Plantation_in_Lukaya%2C_Masaka_District.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  heroKasubiMarket: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Fruits_stall_in_Kasubi_market.jpg/1280px-Fruits_stall_in_Kasubi_market.jpg",
    alt: "Fresh produce at Kasubi Market, Kampala",
    position: "center 60%",
    credit: { author: "Bruno ashimwe winks", source: "https://commons.wikimedia.org/wiki/File:Fruits_stall_in_Kasubi_market.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  heroCoffeeRoastery: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/A_worker_at_the_roastery_checks_on_the_progress_of_coffee_beans_in_the_roasting_machine.jpg/1280px-A_worker_at_the_roastery_checks_on_the_progress_of_coffee_beans_in_the_roasting_machine.jpg",
    alt: "A worker operating a coffee roasting machine in Uganda",
    position: "center",
    credit: { author: "Jameswasswa", source: "https://commons.wikimedia.org/wiki/File:A_worker_at_the_roastery_checks_on_the_progress_of_coffee_beans_in_the_roasting_machine.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  heroKampalaSkyline: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/View_of_Kampala_city_1.jpg/1280px-View_of_Kampala_city_1.jpg",
    alt: "A panoramic view of Kampala city",
    position: "center 60%",
    credit: { author: "Dr. S-mon", source: "https://commons.wikimedia.org/wiki/File:View_of_Kampala_city_1.jpg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
  },
  heroMasakaStreet: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/A_street_view_in_Masaka_town_01.jpg/1280px-A_street_view_in_Masaka_town_01.jpg",
    alt: "A commercial street in Masaka",
    position: "center 57%",
    credit: { author: "BalukuBrian", source: "https://commons.wikimedia.org/wiki/File:A_street_view_in_Masaka_town_01.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  heroOwinoMarket: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/ST._BALIKUDEMBE_OWINO_MARKET.jpg/1280px-ST._BALIKUDEMBE_OWINO_MARKET.jpg",
    alt: "View across St. Balikuddembe (Owino) Market in Kampala",
    position: "center 60%",
    credit: { author: "Alvinategyeka", source: "https://commons.wikimedia.org/wiki/File:ST._BALIKUDEMBE_OWINO_MARKET.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  homeCoffeeProcessing: {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/A_worker_at_the_coffee_roastery_adding_coffee_to_the_roasting_machine.jpg/1280px-A_worker_at_the_coffee_roastery_adding_coffee_to_the_roasting_machine.jpg",
    "alt": "A worker adding coffee beans to a roasting machine in Uganda",
    "position": "center top",
    "fallbackSources": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/A_worker_at_the_coffee_roastery_adding_coffee_to_the_roasting_machine.jpg/960px-A_worker_at_the_coffee_roastery_adding_coffee_to_the_roasting_machine.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/19/A_worker_at_the_coffee_roastery_adding_coffee_to_the_roasting_machine.jpg"
    ],
    "credit": {
      "author": "Jameswasswa",
      "source": "https://commons.wikimedia.org/wiki/File:A_worker_at_the_coffee_roastery_adding_coffee_to_the_roasting_machine.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  homeCommerceCity: {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/View_of_Kampala_city_2.jpg/1280px-View_of_Kampala_city_2.jpg",
    "alt": "Panoramic view across Kampala's urban and commercial landscape",
    "position": "center center",
    "fallbackSources": [
      "https://upload.wikimedia.org/wikipedia/commons/8/8c/View_of_Kampala_city_2.jpg"
    ],
    "credit": {
      "author": "Dr. S-mon",
      "source": "https://commons.wikimedia.org/wiki/File:View_of_Kampala_city_2.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  membershipArtisan: {
    src: "/images/membership/artisan.webp",
    alt: "A drum maker working in a traditional workshop in Mpambire, Mpigi District",
    position: "center 15%",
    credit: { author: "Ssemmanda will", source: "https://commons.wikimedia.org/wiki/File:Artisan_crafting_a_traditional_drum_in_a_workshop,_Mpambire_village,_Mpigi_District,_Uganda_01.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  membershipCoffee: {
    src: "/images/membership/coffee-farmer.webp",
    alt: "A coffee farmer harvesting ripe coffee cherries in Uganda",
    position: "center 46%",
    credit: { author: "Jameswasswa", source: "https://commons.wikimedia.org/wiki/File:Coffee_farmer_during_harvesting_time.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  membershipTailors: {
    src: "/images/membership/tailors.webp",
    alt: "Tailors at their workstations in downtown Kampala",
    position: "center 72%",
    credit: { author: "Rachit.14", source: "https://commons.wikimedia.org/wiki/File:Tailors_at_work.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  coffeePlantationHero: {
    src: "/images/sectors/coffee-plantation.webp",
    alt: "Coffee and matooke intercropping on a Ugandan plantation",
    position: "center 55%",
    credit: { author: "Kateregga1", source: "https://commons.wikimedia.org/wiki/File:Coffee_and_banana_plantation_in_Uganda.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  sectorAgriculture: {
    src: "/images/sectors/agriculture.webp",
    alt: "Coffee growers harvesting ripe cherries in Uganda",
    position: "center 48%",
    credit: { author: "Jameswasswa", source: "https://commons.wikimedia.org/wiki/File:Coffee_farmers_harvesting_coffee.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  sectorEducation: {
    src: "/images/sectors/education.webp",
    alt: "Buganda Royal Institute of Business and Technical Education campus, Kakeeka, Mengo",
    position: "center 49%",
    sourceCredit: { label: "Buganda Royal Institute — official gallery", href: "https://bribte.ac.ug/gallery.html" },
  },
  sectorMaize: {
    src: "/images/sectors/maize.webp",
    alt: "A farmer examining mature maize plants in Uganda",
    position: "center 51%",
    credit: { author: "Emmanuel Ssekaggo", source: "https://commons.wikimedia.org/wiki/File:A_man_in_his_maize_garden_01.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  sectorLivestock: {
    src: "/images/sectors/livestock.webp",
    alt: "A herd of cattle grazing on green pasture in Lira, Uganda",
    position: "center 58%",
    credit: { author: "Ssemmanda will", source: "https://commons.wikimedia.org/wiki/File:Mixed_Herd_Grazing_in_Lira_%E2%80%93_Colors_and_Cattle_of_the_North.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  sectorPoultry: {
    src: "/images/sectors/poultry.webp",
    alt: "Layer chickens feeding in a Ugandan poultry farm",
    position: "center 60%",
    credit: { author: "Ssemmanda will", source: "https://commons.wikimedia.org/wiki/File:Layer_Chicken_feeding_03.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  investmentEducation: {
    src: "/images/sectors/buganda-royal-institute-mulondo.webp",
    alt: "Kabaka Mulondo Building at Buganda Royal Institute of Business and Technical Education, Mengo",
    position: "center 42%",
    sourceCredit: { label: "Buganda Royal Institute — official gallery", href: "https://bribte.ac.ug/gallery.html" },
  },
  sectorHealthcare: {
    src: "/images/sectors/healthcare.webp",
    alt: "Entrance to Kabaka Muteesa II Health Centre IV in Busiimbi, Ssingo, during the handover visit",
    position: "center 23%",
    sourceCredit: { label: "Mengo Hospital — official handover article", href: busimbiHealthCentreArticle },
  },
  healthcareHandover: {
    src: "/images/sectors/busiimbi-hospital-handover.webp",
    alt: "Delegation attending the handover of the Kabaka Muteesa II Health Centre IV in Busiimbi, Mityana",
    position: "center 38%",
    sourceCredit: { label: "Mengo Hospital — official handover article", href: busimbiHealthCentreArticle },
  },
  healthcareCountyVisit: {
    src: "/images/sectors/busiimbi-hospital-visit.webp",
    alt: "Delegates touring the Kabaka Muteesa II Health Centre IV in Ssingo during the handover",
    position: "center 42%",
    sourceCredit: { label: "Mengo Hospital — official handover article", href: busimbiHealthCentreArticle },
  },
  healthcareCentreExterior: {
    src: "/images/sectors/busiimbi-health-centre-exterior.webp",
    alt: "Visitors standing outside the Kabaka Muteesa II Health Centre IV in Busiimbi, Ssingo",
    position: "center 45%",
    sourceCredit: { label: "Mengo Hospital — Investment Company", href: "https://mengohospital.org/mengo-hospital-investment-company/" },
  },
  healthcareCentreWard: {
    src: "/images/sectors/busiimbi-health-centre-ward.webp",
    alt: "Hospital ward with beds and clinical equipment pictured by Mengo Hospital Investment Company",
    position: "center 43%",
    sourceCredit: { label: "Mengo Hospital — Investment Company", href: "https://mengohospital.org/mengo-hospital-investment-company/" },
  },
  healthcareEyeScreening: {
    src: "/images/sectors/ssingo-eye-screening.webp",
    alt: "Eye examination with a slit-lamp microscope, pictured in Mengo Hospital's report on new eye-screening equipment in Ssingo",
    position: "center 48%",
    sourceCredit: { label: "Mengo Hospital — Ssingo eye-screening report", href: "https://mengohospital.org/muteesa-ii-health-centre-iv-in-ssingo-receives-modern-eye-screening-machine/" },
  },
  sectorInfrastructure: {
    src: "/images/sectors/infrastructure.webp",
    alt: "Urban development and property in Kampala",
    position: "center 60%",
    credit: { author: "Dr. S-mon", source: "https://commons.wikimedia.org/wiki/File:View_of_Kampala_city_1.jpg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
  },
  sectorMedia: {
    src: "/images/sectors/media.webp",
    alt: "Broadcasters and radio production equipment inside the 89.2 CBS FM studio",
    position: "center 45%",
    sourceCredit: { label: "BICUL — Buganda Investment Profile, 2025 (CBS FM, p. 25)", href: "https://bicul.co.ug/wp-content/uploads/2025/09/BUGANDAINVESTMENTPROFILEED32025.pdf#page=14" },
  },
  investmentMedia: {
    src: "/images/sectors/bbs-production-studio.webp",
    alt: "Television production cameras and presenters in a BBS Terefayina studio",
    position: "center 50%",
    sourceCredit: { label: "BICUL — Buganda Investment Profile, 2025 (BBS Terefayina, p. 24)", href: "https://bicul.co.ug/wp-content/uploads/2025/09/BUGANDAINVESTMENTPROFILEED32025.pdf#page=14" },
  },
  investmentK2Partnership: {
    src: "/images/sectors/k2-airtel-partnership.webp",
    alt: "K2 Telecom and Airtel representatives at the golden partnership announcement",
    position: "center 38%",
    sourceCredit: { label: "K2 Telecom — partnership announcement", href: "https://k2telecom.ug/k2-telecom-and-airtel-re-confirm-golden-partnership/" },
  },
  sectorTourism: {
    src: "/images/sectors/tourism.webp",
    alt: "Lake Victoria shoreline on the Ssese Islands",
    position: "center 55%",
    credit: { author: "Jiame Josh", source: "https://commons.wikimedia.org/wiki/File:Shores_of_Lake_Victoria_at_Ssese_Islands.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  homeMembershipPartnership: {
    src: "/images/membership/henan-chamber-partnership.webp",
    alt: "Business representatives attending the China Henan Chamber of Commerce leadership ceremony in Kololo, Kampala",
    position: "center 26%",
  },
} satisfies Record<string, ChamberPhoto>;

