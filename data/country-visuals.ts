// data/country-visuals.ts
// Real photos for each /country/[id] page. Kept separate from countries.ts so
// the country text and data are never touched when photos are added.
//
// Photos are free to use: Unsplash License (no Unsplash+ / Getty premium
// images), or an open licence named in the entry (e.g. GODL-India from
// Wikimedia Commons). Each one is shown from its source and credited with a link.

export interface CountryPhoto {
  /** images.unsplash.com URL without size parameters */
  src: string;
  alt: string;
  /** Short caption shown under the photo, e.g. "Merlion Park, Singapore" */
  caption: string;
  photographer: string;
  /** Unsplash profile, e.g. https://unsplash.com/@cirala_sky */
  photographerUrl: string;
  /** The photo's page on Unsplash (or on the site it comes from) */
  photoPage: string;
  /** Where the photo comes from, shown in the credit. Default: "Unsplash" */
  sourceName?: string;
  /** Licence to name in the credit when it is not the Unsplash License, e.g. "GODL-India" */
  license?: string;
  /** "contain" shows the whole photo (nothing cropped) in the page header */
  fit?: "cover" | "contain";
}

export interface CountryPhotoSet {
  /** Wide photo under the page header */
  hero: CountryPhoto;
  /** Photos placed between the sections of the Detailed Guide */
  gallery: CountryPhoto[];
}

const UTM = "utm_source=legal_galaxy&utm_medium=referral";

export const countryPhotos: Record<string, CountryPhotoSet> = {
  singapore: {
    hero: {
      src: "https://images.unsplash.com/photo-1519915778969-73265ac7e9b3",
      alt: "Singapore city skyline seen from Craig Road",
      caption: "Singapore skyline from Craig Road",
      photographer: "Alaric Sim",
      photographerUrl: "https://unsplash.com/@cirala_sky",
      photoPage: "https://unsplash.com/photos/JyZu9QC24YA",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1565967511849-76a60a516170",
        alt: "The Merlion statue lit up at night in front of Marina Bay Sands",
        caption: "The Merlion at Merlion Park, Marina Bay",
        photographer: "Joshua Ang",
        photographerUrl: "https://unsplash.com/@jangus231",
        photoPage: "https://unsplash.com/photos/Gf_KqXHU-PY",
      },
      {
        src: "https://images.unsplash.com/photo-1628221680019-f28a2716e727",
        alt: "Aerial view of Marina Bay Sands and the city at blue hour",
        caption: "Marina Bay Sands at blue hour",
        photographer: "Keming Tan",
        photographerUrl: "https://unsplash.com/@kemingt",
        photoPage: "https://unsplash.com/photos/hGgM1F_Mq6g",
      },
      {
        src: "https://images.unsplash.com/photo-1496939503932-f773e550e796",
        alt: "The Supertrees at Gardens by the Bay lit up at night",
        caption: "Supertree Grove, Gardens by the Bay",
        photographer: "Mike Enerio",
        photographerUrl: "https://unsplash.com/@mikeenerio",
        photoPage: "https://unsplash.com/photos/FkD-bmfMgtw",
      },
      {
        src: "https://images.unsplash.com/photo-1516003432997-8521a1afdf11",
        alt: "Chinatown street in Singapore with lanterns lit after sunset",
        caption: "Chinatown, Singapore",
        photographer: "Carson Arias",
        photographerUrl: "https://unsplash.com/@carsonarias",
        photoPage: "https://unsplash.com/photos/tbxGfdmbnkY",
      },
      {
        src: "https://images.unsplash.com/photo-1640073763915-183e30b4a0e4",
        alt: "The HSBC Rain Vortex indoor waterfall at Jewel Changi Airport",
        caption: "Rain Vortex, Jewel Changi Airport",
        photographer: "j.",
        photographerUrl: "https://unsplash.com/@ja_heic",
        photoPage: "https://unsplash.com/photos/S2IT77ubhuM",
      },
    ],
  },
  // Costa Rica
  "costa-rica": {
    hero: {
      src: "https://images.unsplash.com/photo-1643400812282-4ef456a7b352",
      alt: "Aerial view of a beach and a forested coast",
      caption: "Pacific coast from the air",
      photographer: "Luis Diego Aguilar",
      photographerUrl: "https://unsplash.com/@luisdy18",
      photoPage: "https://unsplash.com/photos/una-vista-aerea-de-una-playa-y-una-zona-boscosa-4hl866ST7kI",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1620658927695-c33df6fb8130",
        alt: "Waterfalls in the middle of a forest",
        caption: "Waterfall in the rainforest",
        photographer: "Marcelo Villalobos",
        photographerUrl: "https://unsplash.com/@va___designs",
        photoPage: "https://unsplash.com/photos/cascadas-en-medio-del-bosque-durante-el-dia-qH635B_agHg",
      },
      {
        src: "https://images.unsplash.com/photo-1552727131-5fc6af16796d",
        alt: "A black and yellow bird perched on a tree branch",
        caption: "Tropical bird on a branch",
        photographer: "Zdeněk Macháček",
        photographerUrl: "https://unsplash.com/@zmachacek",
        photoPage: "https://unsplash.com/photos/pajaro-negro-y-amarillo-parado-en-la-rama-de-un-arbol-XUFMiGkv-60",
      },
      {
        src: "https://images.unsplash.com/photo-1602190630787-ad7cb65afa78",
        alt: "A person standing on a hanging bridge in the forest",
        caption: "Hanging bridge in the forest",
        photographer: "Selina Bubendorfer",
        photographerUrl: "https://unsplash.com/@selina_bub",
        photoPage: "https://unsplash.com/photos/persona-en-chaqueta-amarilla-de-pie-en-el-puente-colgante-X3zFdLVQLKE",
      },
      {
        src: "https://images.unsplash.com/photo-1586768019524-c6e902168263",
        alt: "A blue, yellow and red parrot",
        caption: "Colourful macaw",
        photographer: "Zdeněk Macháček",
        photographerUrl: "https://unsplash.com/@zmachacek",
        photoPage: "https://unsplash.com/photos/loro-azul-amarillo-y-rojo-46tBp3bP8LQ",
      },
      {
        src: "https://images.unsplash.com/photo-1580094333632-438bdc04f79f",
        alt: "A tall mountain under a heavily clouded sky",
        caption: "Mountain under the clouds",
        photographer: "Cosmic Timetraveler",
        photographerUrl: "https://unsplash.com/@cosmictimetraveler",
        photoPage: "https://unsplash.com/photos/una-montana-muy-alta-con-un-cielo-muy-nublado-sobre-ella-LgrGHYZzBSk",
      },
    ],
  },
  // Ethiopia
  ethiopia: {
    hero: {
      src: "https://images.unsplash.com/photo-1572888195250-3037a59d3578",
      alt: "Aerial view of mountain landscape",
      caption: "Highlands from the air",
      photographer: "Erik Hathaway",
      photographerUrl: "https://unsplash.com/@erikhathaway",
      photoPage: "https://unsplash.com/photos/photographie-aerienne-de-montagne-eRFC0_U0hGE",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1634029878815-1bb307302471",
        alt: "A waterfall in the middle of a green valley",
        caption: "Waterfall in a green valley",
        photographer: "Yohannes Minas",
        photographerUrl: "https://unsplash.com/@yohannesminas",
        photoPage: "https://unsplash.com/photos/une-cascade-au-milieu-dune-vallee-verdoyante-MLagkKCpmlw",
      },
      {
        src: "https://images.unsplash.com/photo-1771495562804-373fb516114c",
        alt: "A busy street with cars and tall buildings at dusk",
        caption: "City street at dusk",
        photographer: "Bemnet Mesfin",
        photographerUrl: "https://unsplash.com/@bemnetmesfin",
        photoPage: "https://unsplash.com/photos/rue-animee-avec-voitures-et-grands-immeubles-au-crepuscule-vpCmyM2KPEA",
      },
      {
        src: "https://images.unsplash.com/photo-1774529233247-d3f34ed11994",
        alt: "Coffee poured from a traditional jug into a cup",
        caption: "Traditional coffee",
        photographer: "Amanuel Kebede",
        photographerUrl: "https://unsplash.com/@amanuelet",
        photoPage: "https://unsplash.com/photos/verser-du-cafe-dune-cruche-traditionnelle-dans-une-tasse-v-NdnkoKEQs",
      },
      {
        src: "https://images.unsplash.com/photo-1778079247396-9c0e01c83c8b",
        alt: "A woman selling spices at an outdoor market",
        caption: "Spice market",
        photographer: "Hendrik Morkel",
        photographerUrl: "https://unsplash.com/@hendrikmorkel",
        photoPage: "https://unsplash.com/photos/femme-vendant-des-epices-sur-un-marche-en-plein-air-tE9Qsv_eV2o",
      },
      {
        src: "https://images.unsplash.com/photo-1781684025382-fb7e6dff59c4",
        alt: "A fruit stand with bananas, watermelons and papayas",
        caption: "Fruit stand",
        photographer: "Msganaw Wogaso",
        photographerUrl: "https://unsplash.com/@msgnw",
        photoPage: "https://unsplash.com/photos/un-stand-de-fruits-vibrant-presentant-des-bananes-fraiches-des-pasteques-et-des-papayes-AhPCSGbZ9Hs",
      },
    ],
  },
  // France
  france: {
    hero: {
      src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      alt: "The Eiffel Tower in Paris",
      caption: "Eiffel Tower, Paris",
      photographer: "Chris Karidis",
      photographerUrl: "https://unsplash.com/@chriskaridis",
      photoPage: "https://unsplash.com/photos/eiffel-tower-paris-france-nnzkZNYWHaU",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
        alt: "The Pont Alexandre III bridge in Paris",
        caption: "Pont Alexandre III, Paris",
        photographer: "Léonard Cotte",
        photographerUrl: "https://unsplash.com/@ettocl",
        photoPage: "https://unsplash.com/photos/pont-alexandre-iii-bridge-in-paris-R5scocnOOdM",
      },
      {
        src: "https://images.unsplash.com/photo-1783591176375-e0a6e3f69071",
        alt: "A lavender field with a tree in Valensole",
        caption: "Lavender fields, Valensole",
        photographer: "CHRIS ROYER Photographie",
        photographerUrl: "https://unsplash.com/@chrisroyerpix",
        photoPage: "https://unsplash.com/photos/lavender-field-with-tree-in-valensole-kBBCDcoDmH4",
      },
      {
        src: "https://images.unsplash.com/photo-1782252152159-b3c66c176da8",
        alt: "Mont Saint-Michel across a grassy plain at dawn",
        caption: "Mont Saint-Michel",
        photographer: "Rafael Peier",
        photographerUrl: "https://unsplash.com/@rafaelpeier",
        photoPage: "https://unsplash.com/photos/mont-saint-michel-across-a-winding-grassy-plain-at-dawn-5qc-hdkepSM",
      },
      {
        src: "https://images.unsplash.com/photo-1603378995290-8d4ce0495ddd",
        alt: "The Arc de Triomphe in Paris under a blue sky",
        caption: "Arc de Triomphe, Paris",
        photographer: "Bastien Nvs",
        photographerUrl: "https://unsplash.com/@bastien_nvs",
        photoPage: "https://unsplash.com/photos/arc-de-triomphe-in-paris-SprV1eqNrqM",
      },
      {
        src: "https://images.unsplash.com/photo-1758002253582-fbebc2341503",
        alt: "The Eiffel Tower rising above Parisian rooftops and trees",
        caption: "Paris rooftops",
        photographer: "Kevin Bessat",
        photographerUrl: "https://unsplash.com/@kevinbessat",
        photoPage: "https://unsplash.com/photos/eiffel-tower-rises-above-parisian-rooftops-and-trees-s68juqYE6PE",
      },
    ],
  },
  // Germany
  germany: {
    hero: {
      src: "https://images.unsplash.com/photo-1554072675-66db59dba46f",
      alt: "The Brandenburg Gate with the Berlin TV Tower behind",
      caption: "Brandenburg Gate, Berlin",
      photographer: "Ansgar Scheffold",
      photographerUrl: "https://unsplash.com/@ansgarscheffold",
      photoPage: "https://unsplash.com/photos/brandenburg-gate-and-tv-tower-berlin-mtfTz0FnwBw",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1534313314376-a72289b6181e",
        alt: "Neuschwanstein Castle",
        caption: "Neuschwanstein Castle",
        photographer: "Eric Marty",
        photographerUrl: "https://unsplash.com/@martye",
        photoPage: "https://unsplash.com/photos/neuschwanstein-castle-germany-IZunjrb3soo",
      },
      {
        src: "https://images.unsplash.com/photo-1618259278412-2819cbdea4dc",
        alt: "The German flag above the Reichstag building in Berlin",
        caption: "Reichstag, Berlin",
        photographer: "Maheshkumar Painam",
        photographerUrl: "https://unsplash.com/@maheshkumar_painam",
        photoPage: "https://unsplash.com/photos/reichstag-building-and-german-flag-berlin-HF-lFqdOMF8",
      },
      {
        src: "https://images.unsplash.com/photo-1634627219651-70f2c49a5bcd",
        alt: "A motorboat on the Spree near Berlin Cathedral",
        caption: "Berlin Cathedral and the Spree",
        photographer: "Julia Solonina",
        photographerUrl: "https://unsplash.com/@julie_soul",
        photoPage: "https://unsplash.com/photos/berlin-cathedral-and-boat-on-spree-5NnK3nJ44g8",
      },
      {
        src: "https://images.unsplash.com/photo-1622214366189-72b19cc61597",
        alt: "The Old Bridge over the Neckar in Heidelberg",
        caption: "Old Bridge, Heidelberg",
        photographer: "Tobias Reich",
        photographerUrl: "https://unsplash.com/@electerious",
        photoPage: "https://unsplash.com/photos/old-bridge-over-neckar-in-heidelberg-UV3RF73x-v0",
      },
      {
        src: "https://images.unsplash.com/photo-1501952476817-d7ae22e8ee4e",
        alt: "Reichsburg Cochem castle above the town",
        caption: "Reichsburg Cochem",
        photographer: "Kai Pilger",
        photographerUrl: "https://unsplash.com/@kaip",
        photoPage: "https://unsplash.com/photos/reichsburg-cochem-castle-in-cochem--uQBxh6L5D4",
      },
    ],
  },
  // India
  india: {
    hero: {
      src: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Ram_Janmbhoomi_Mandir%2C_Ayodhya_Dham.jpg",
      alt: "Shri Ram Janmabhoomi Mandir in Ayodhya",
      caption: "Ram Mandir, Ayodhya",
      photographer: "Prime Minister's Office",
      photographerUrl: "https://commons.wikimedia.org/wiki/File:Ram_Janmbhoomi_Mandir,_Ayodhya_Dham.jpg",
      photoPage: "https://commons.wikimedia.org/wiki/File:Ram_Janmbhoomi_Mandir,_Ayodhya_Dham.jpg",
      sourceName: "Wikimedia Commons",
      license: "GODL-India",
      fit: "contain",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1519955266818-0231b63402bc",
        alt: "People walking through a stone pavilion with arched columns at the Red Fort",
        caption: "Red Fort, Delhi",
        photographer: "Mitchell Ng Liang an",
        photographerUrl: "https://unsplash.com/@mitchellngyummy",
        photoPage: "https://unsplash.com/photos/people-in-red-fort-stone-pavilion-s34iTpkwnF0",
      },
      {
        src: "https://images.unsplash.com/photo-1561359313-0639aad49ca6",
        alt: "Boats on the Ganges before the stone ghats and temples of Varanasi",
        caption: "Ghats of Varanasi",
        photographer: "Srivatsan Balaji",
        photographerUrl: "https://unsplash.com/@srivatsan",
        photoPage: "https://unsplash.com/photos/boats-on-ganges-river-in-varanasi-T5s48osIQTU",
      },
      {
        src: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
        alt: "People walking along zigzagging paths at Amber Fort in Jaipur",
        caption: "Amber Fort, Jaipur",
        photographer: "Meriç Dağlı",
        photographerUrl: "https://unsplash.com/@meric",
        photoPage: "https://unsplash.com/photos/amber-fort-zigzagging-paths-in-jaipur-ZgbzOZW9U3o",
      },
      {
        src: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073",
        alt: "A person rowing a boat on the water before the Golden Temple in Amritsar",
        caption: "Golden Temple, Amritsar",
        photographer: "Raghu Nayyar",
        photographerUrl: "https://unsplash.com/@raghunayyar",
        photoPage: "https://unsplash.com/photos/golden-temple-boat-in-amritsar-dskdujAQU44",
      },
      {
        src: "https://images.unsplash.com/photo-1524230507669-5ff97982bb5e",
        alt: "Hawa Mahal in Jaipur during the day",
        caption: "Hawa Mahal, Jaipur",
        photographer: "Annie Spratt",
        photographerUrl: "https://unsplash.com/@anniespratt",
        photoPage: "https://unsplash.com/photos/hawa-mahal-india-at-daytime-WCgioEcEVNc",
      },
      {
        src: "https://images.unsplash.com/photo-1517330357046-3ab5a5dd42a1",
        alt: "A yellow auto rickshaw on the road",
        caption: "Auto rickshaw on the road",
        photographer: "Karthik Chandran",
        photographerUrl: "https://unsplash.com/@karthikchandrasekar",
        photoPage: "https://unsplash.com/photos/selective-focus-photography-of-yellow-auto-rickshaw-on-road-4e0PvfHClnI",
      },
      {
        src: "https://images.unsplash.com/photo-1496372412473-e8548ffd82bc",
        alt: "The Victoria Memorial reflected in a pond under a pink sky in Kolkata",
        caption: "Victoria Memorial, Kolkata",
        photographer: "Martin Jernberg",
        photographerUrl: "https://unsplash.com/@martinjernberg",
        photoPage: "https://unsplash.com/photos/victoria-memorial-in-kolkata-at-dusk-nE2gf1scItI",
      },
      {
        src: "https://images.unsplash.com/photo-1598090216740-eb040d8c3f82",
        alt: "A golden statue of Ganesha adorned with flowers in an ornate temple",
        caption: "Ganesha in a temple",
        photographer: "Mahesh MV",
        photographerUrl: "https://unsplash.com/@maheshmv96",
        photoPage: "https://unsplash.com/photos/ganesha-statue-in-ornate-temple-OVBTaeB0TCc",
      },
      {
        src: "https://images.unsplash.com/photo-1572782252655-9c8771392601",
        alt: "A stone fortification wall along a narrow green mountain ridge",
        caption: "Hill fort on a green ridge",
        photographer: "Sachin Tandale",
        photographerUrl: "https://unsplash.com/@sachintandale",
        photoPage: "https://unsplash.com/photos/stone-fortification-on-green-mountain-ridge-QQlWHehI0ts",
      },
      {
        src: "https://images.unsplash.com/photo-1608942025318-1191eeade556",
        alt: "Snow-covered mountains under a grey sky",
        caption: "Snow-covered mountains",
        photographer: "Ashwini Chaudhary(Monty)",
        photographerUrl: "https://unsplash.com/@suicide_chewbacca",
        photoPage: "https://unsplash.com/photos/snow-covered-mountain-under-gray-sky-gkIXFjDRyDc",
      },
      {
        src: "https://images.unsplash.com/photo-1532375810709-75b1da00537c",
        alt: "The national flag of India on a pole",
        caption: "National flag of India",
        photographer: "Naveed Ahmed",
        photographerUrl: "https://unsplash.com/@naveedahmed",
        photoPage: "https://unsplash.com/photos/national-flag-of-india-waving-9Dt4WutvwDs",
      },
      {
        src: "https://images.unsplash.com/photo-1524613032530-449a5d94c285",
        alt: "Domes and arches of a historic mosque",
        caption: "Historic mosque architecture",
        photographer: "Tiago Rosado",
        photographerUrl: "https://unsplash.com/@tiagorosado",
        photoPage: "https://unsplash.com/photos/architectural-photography-of-mosque-mwV6PsB-7Bk",
      },
      {
        src: "https://images.unsplash.com/photo-1523544261025-3159599b1fc3",
        alt: "A painted teal and gold floral dome interior",
        caption: "Painted dome interior",
        photographer: "Ashim D'Silva",
        photographerUrl: "https://unsplash.com/@randomlies",
        photoPage: "https://unsplash.com/photos/teal-and-gold-floral-dome-pillar-interior-KF7pv-8OiyY",
      },
      {
        src: "https://images.unsplash.com/photo-1477587458883-47145ed94245",
        alt: "Two men riding decorated white horses past Hawa Mahal in Jaipur",
        caption: "Decorated horses in Jaipur",
        photographer: "Aditya Siva",
        photographerUrl: "https://unsplash.com/@msaditya9",
        photoPage: "https://unsplash.com/photos/men-riding-decorated-horses-past-hawa-mahal-6rDbvXzIVpQ",
      },
    ],
  },
  // Ireland
  ireland: {
    hero: {
      src: "https://images.unsplash.com/photo-1759173342397-a85b0ed6155b",
      alt: "Dramatic cliffs above a choppy ocean",
      caption: "Atlantic cliffs",
      photographer: "Jerry Wei",
      photographerUrl: "https://unsplash.com/@findway_jerry",
      photoPage: "https://unsplash.com/photos/dramatic-cliffs-overlook-a-vast-choppy-ocean-w98cvKp36z8",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1773587563640-2ff1d469953f",
        alt: "Colourful houses above a cathedral by the water at sunset",
        caption: "Harbour town at sunset",
        photographer: "Fabian Kleiser",
        photographerUrl: "https://unsplash.com/@fabiankleiser",
        photoPage: "https://unsplash.com/photos/colorful-houses-overlook-a-cathedral-by-the-water-at-sunset-hmsd4bDppT0",
      },
      {
        src: "https://images.unsplash.com/photo-1570875450638-044bca38ec92",
        alt: "Sea cliffs on a clear day",
        caption: "Cliffs of Moher",
        photographer: "Saad Chaudhry",
        photographerUrl: "https://unsplash.com/@saadchdhry",
        photoPage: "https://unsplash.com/photos/sea-and-cliff-during-daytime-Xm5jDcBv_oE",
      },
      {
        src: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3",
        alt: "A road winding between green mountains",
        caption: "Mountain road",
        photographer: "Andrew Ridley",
        photographerUrl: "https://unsplash.com/@aridley88",
        photoPage: "https://unsplash.com/photos/concrete-road-between-mountains-Kt5hRENuotI",
      },
      {
        src: "https://images.unsplash.com/photo-1611087642788-e41c41f5680b",
        alt: "Green hills beside the water",
        caption: "Green hills by the water",
        photographer: "Marian Brandt",
        photographerUrl: "https://unsplash.com/@marianbrandt2000",
        photoPage: "https://unsplash.com/photos/green-grass-covered-mountain-beside-body-of-water-during-daytime-WVEBqXRGcy8",
      },
      {
        src: "https://images.unsplash.com/photo-1763736809873-79ff9eb96f8a",
        alt: "People walking down a street decorated with flags",
        caption: "Street decorated with flags",
        photographer: "Jonathan Borba",
        photographerUrl: "https://unsplash.com/@jonathanborba",
        photoPage: "https://unsplash.com/photos/people-walking-down-a-street-decorated-with-flags-kjeETlRr8Zw",
      },
    ],
  },
  // Italy
  italy: {
    hero: {
      src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
      alt: "The Colosseum in Rome",
      caption: "Colosseum, Rome",
      photographer: "David Köhler",
      photographerUrl: "https://unsplash.com/@davidkhlr",
      photoPage: "https://unsplash.com/photos/colosseum-arena-photography-VFRTXGw1VjU",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f",
        alt: "The Grand Canal in Venice",
        caption: "Grand Canal, Venice",
        photographer: "Dan Novac",
        photographerUrl: "https://unsplash.com/@dnovac",
        photoPage: "https://unsplash.com/photos/venice-grand-canal-italy-1naE8177_bI",
      },
      {
        src: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
        alt: "The coastal village of Manarola",
        caption: "Manarola, Cinque Terre",
        photographer: "Jack Ward",
        photographerUrl: "https://unsplash.com/@jackward",
        photoPage: "https://unsplash.com/photos/manarola-italy-rknrvCrfS1k",
      },
      {
        src: "https://images.unsplash.com/photo-1528114039593-4366cc08227d",
        alt: "Florence Cathedral above the city skyline",
        caption: "Florence Cathedral",
        photographer: "Giuseppe Mondì",
        photographerUrl: "https://unsplash.com/@masinutoscana",
        photoPage: "https://unsplash.com/photos/florence-cathedral-skyline-with-trees-Qq1fwSLM0N0",
      },
      {
        src: "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e",
        alt: "A winding road lined with cypress trees in Tuscany",
        caption: "Tuscany hills",
        photographer: "Luca Micheli",
        photographerUrl: "https://unsplash.com/@lucamicheli",
        photoPage: "https://unsplash.com/photos/winding-road-in-tuscany-hills-r9RW20TrQ0Y",
      },
      {
        src: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9",
        alt: "The Rialto Bridge in Venice",
        caption: "Rialto Bridge, Venice",
        photographer: "Damiano Baschiera",
        photographerUrl: "https://unsplash.com/@damiano_baschiera",
        photoPage: "https://unsplash.com/photos/rialto-bridge-venice-italy-hFXZ5cNfkOk",
      },
    ],
  },
  // Japan
  japan: {
    hero: {
      src: "https://images.unsplash.com/photo-1528164344705-47542687000d",
      alt: "The Chureito Pagoda overlooking Fujiyoshida with Mount Fuji behind",
      caption: "Chureito Pagoda and Mount Fuji",
      photographer: "Manuel Cosentino",
      photographerUrl: "https://unsplash.com/@manucosen",
      photoPage: "https://unsplash.com/photos/chureito-pagoda-and-mount-fuji-n--CMLApjfI",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1542051841857-5f90071e7989",
        alt: "Cars driving through a neon-lit intersection in Shibuya, Tokyo, at night",
        caption: "Shibuya, Tokyo at night",
        photographer: "Jezael Melgoza",
        photographerUrl: "https://unsplash.com/@jezar",
        photoPage: "https://unsplash.com/photos/cars-in-neon-shibuya-intersection-alY6_OpdwRQ",
      },
      {
        src: "https://images.unsplash.com/photo-1601823984263-b87b59798b70",
        alt: "A red torii gate on a forest path",
        caption: "Torii gate on a forest path",
        photographer: "Syuhei Inoue",
        photographerUrl: "https://unsplash.com/@_______life_",
        photoPage: "https://unsplash.com/photos/red-torii-gate-on-forest-path-kaoHI0iHJPM",
      },
      {
        src: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65",
        alt: "Mount Fuji, Japan",
        caption: "Mount Fuji",
        photographer: "JJ Ying",
        photographerUrl: "https://unsplash.com/@jjying",
        photoPage: "https://unsplash.com/photos/mt-fuji-japan-9Qwbfa_RM94",
      },
      {
        src: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9",
        alt: "A pagoda surrounded by trees",
        caption: "Pagoda among the trees",
        photographer: "Su San Lee",
        photographerUrl: "https://unsplash.com/@blackodc",
        photoPage: "https://unsplash.com/photos/pagoda-surrounded-by-trees-E_eWwM29wfU",
      },
      {
        src: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36",
        alt: "A stone path between rows of red wooden torii pillars",
        caption: "Path through red torii gates",
        photographer: "Lin Mei",
        photographerUrl: "https://unsplash.com/@mytinyatlas",
        photoPage: "https://unsplash.com/photos/gray-pathway-between-red-and-black-wooden-pillar-NYyCqdBOKwc",
      },
    ],
  },
  // Netherlands
  netherlands: {
    hero: {
      src: "https://images.unsplash.com/photo-1595698251407-8e7e3030a715",
      alt: "Windmills along a canal at Kinderdijk at golden hour",
      caption: "Windmills at Kinderdijk",
      photographer: "Thomas Bormans",
      photographerUrl: "https://unsplash.com/@thomasbormans",
      photoPage: "https://unsplash.com/photos/windmills-along-kinderdijk-canal-kNmlCjM3apA",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4",
        alt: "A canal in Amsterdam at dusk",
        caption: "Amsterdam canal at dusk",
        photographer: "Azhar J",
        photographerUrl: "https://unsplash.com/@azhrjl",
        photoPage: "https://unsplash.com/photos/amsterdam-canal-with-historic-buildings-t2hgHV1R7_g",
      },
      {
        src: "https://images.unsplash.com/photo-1584003564911-a7a321c84e1c",
        alt: "Bicycles parked on a bridge over an Amsterdam canal",
        caption: "Bicycles on a canal bridge",
        photographer: "Gaurav Jain",
        photographerUrl: "https://unsplash.com/@gj098",
        photoPage: "https://unsplash.com/photos/bicycles-on-amsterdam-canal-bridge-2K2SR19RLg8",
      },
      {
        src: "https://images.unsplash.com/photo-1583295125721-766a0088cd3f",
        alt: "Narrow canal houses with gabled facades reflecting in the water",
        caption: "Canal houses, Amsterdam",
        photographer: "Matheo JBT",
        photographerUrl: "https://unsplash.com/@matheo_jbt",
        photoPage: "https://unsplash.com/photos/canal-houses-in-amsterdam-3vQXi_i0P4w",
      },
      {
        src: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017",
        alt: "Boats moored along a canal in Amsterdam",
        caption: "Boats on an Amsterdam canal",
        photographer: "Adrien Olichon",
        photographerUrl: "https://unsplash.com/@adrienolichon",
        photoPage: "https://unsplash.com/photos/boats-on-canal-in-amsterdam-QRtym77B6xk",
      },
      {
        src: "https://images.unsplash.com/photo-1595267688272-883f691e4af8",
        alt: "Sheep grazing on a green field",
        caption: "Dutch countryside",
        photographer: "E Mens",
        photographerUrl: "https://unsplash.com/@kwakus",
        photoPage: "https://unsplash.com/photos/white-sheep-on-green-grass-field-during-daytime-yEpUny1hxoE",
      },
    ],
  },
  // South Korea
  "south-korea": {
    hero: {
      src: "https://images.unsplash.com/photo-1532649097480-b67d52743b69",
      alt: "A crescent moon above the illuminated skyline of Seoul at night",
      caption: "Seoul skyline at night",
      photographer: "Ping Onganankun",
      photographerUrl: "https://unsplash.com/@pingsterz",
      photoPage: "https://unsplash.com/photos/crescent-moon-over-seoul-skyline-5htrsUUbFGI",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1570191913384-7b4ff11716e7",
        alt: "Namsan Tower rising above a forested hill and stone wall in Seoul",
        caption: "N Seoul Tower on Namsan",
        photographer: "Robson Hatsukami Morgan",
        photographerUrl: "https://unsplash.com/@robsonhmorgan",
        photoPage: "https://unsplash.com/photos/namsan-tower-above-stone-wall-seoul-ku9Ftte6Ymo",
      },
      {
        src: "https://images.unsplash.com/photo-1602479185195-32f5cd203559",
        alt: "People in traditional hanbok walking down a corridor with red pillars in Seoul",
        caption: "Hanbok at a Seoul palace",
        photographer: "jet dela cruz",
        photographerUrl: "https://unsplash.com/@jetjetdelacruz",
        photoPage: "https://unsplash.com/photos/people-in-hanbok-walking-in-seoul-AOI_fg7A28w",
      },
      {
        src: "https://images.unsplash.com/photo-1538485399081-7191377e8241",
        alt: "People walking down a narrow street in Seoul lined with glowing neon signs",
        caption: "Neon street in Seoul",
        photographer: "Stéphan Valentin",
        photographerUrl: "https://unsplash.com/@valentinsteph",
        photoPage: "https://unsplash.com/photos/neon-street-in-seoul-at-night-wepDTOWs4d0",
      },
      {
        src: "https://images.unsplash.com/photo-1448523183439-d2ac62aca997",
        alt: "A traditional green and red painted temple roof",
        caption: "Traditional temple architecture",
        photographer: "Brady Bellini",
        photographerUrl: "https://unsplash.com/@brady_bellini",
        photoPage: "https://unsplash.com/photos/green-and-red-temple-t5dGNNQVwg8",
      },
      {
        src: "https://images.unsplash.com/photo-1554310603-d39d43033735",
        alt: "A city skyline with tall buildings and a river under a pink sky",
        caption: "City skyline by the river",
        photographer: "Ciaran O'Brien",
        photographerUrl: "https://unsplash.com/@icidius",
        photoPage: "https://unsplash.com/photos/city-skyline-with-river-and-buildings-LoGWCnEVDgU",
      },
    ],
  },
  // Spain
  spain: {
    hero: {
      src: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4",
      alt: "Aerial view of the Metropolis building on Gran Vía, Madrid",
      caption: "Gran Vía, Madrid",
      photographer: "Florian Wehde",
      photographerUrl: "https://unsplash.com/@florianwehde",
      photoPage: "https://unsplash.com/photos/metropolis-building-and-gran-via-madrid-WBGjg0DsO_g",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1573611030146-ff6916c398fa",
        alt: "Plaza de España in Seville with its canal",
        caption: "Plaza de España, Seville",
        photographer: "Harrison Fitts",
        photographerUrl: "https://unsplash.com/@harrisonfitts",
        photoPage: "https://unsplash.com/photos/plaza-de-espana-in-seville-VXHqJN52K6s",
      },
      {
        src: "https://images.unsplash.com/photo-1509840841025-9088ba78a826",
        alt: "Seville Cathedral and the Giralda tower",
        caption: "Giralda, Seville",
        photographer: "Henrique Ferreira",
        photographerUrl: "https://unsplash.com/@rickpsd",
        photoPage: "https://unsplash.com/photos/seville-cathedral-and-giralda-in-seville-62QRdDoe44M",
      },
      {
        src: "https://images.unsplash.com/photo-1786978297258-f3b349839551",
        alt: "The spire of Toledo Cathedral",
        caption: "Toledo Cathedral",
        photographer: "Richard Williams",
        photographerUrl: "https://unsplash.com/@richardjw",
        photoPage: "https://unsplash.com/photos/toledo-cathedral-spire-in-spain-hGhZST2Ot-I",
      },
      {
        src: "https://images.unsplash.com/photo-1504019347908-b45f9b0b8dd5",
        alt: "Rocky cliffs over a blue sea",
        caption: "Mediterranean coast",
        photographer: "Drew Dizzy Graham",
        photographerUrl: "https://unsplash.com/@dizzyd718",
        photoPage: "https://unsplash.com/photos/rocky-cliffs-over-blue-sea-cB4Uqoc9D9k",
      },
      {
        src: "https://images.unsplash.com/photo-1495562569060-2eec283d3391",
        alt: "A red bicycle beside a café table in Seville",
        caption: "Café street, Seville",
        photographer: "Johan Mouchet",
        photographerUrl: "https://unsplash.com/@johanmouchet",
        photoPage: "https://unsplash.com/photos/red-bicycle-beside-cafe-table-in-seville-Z95viY3WaZs",
      },
    ],
  },
  // Switzerland
  switzerland: {
    hero: {
      src: "https://images.unsplash.com/photo-1527095655060-4026c4af2b25",
      alt: "Oeschinensee lake near Kandersteg",
      caption: "Oeschinensee, Kandersteg",
      photographer: "Pascal Debrunner",
      photographerUrl: "https://unsplash.com/@debrupas",
      photoPage: "https://unsplash.com/photos/oeschinensee-lake-in-kandersteg-switzerland-UTbcrtjp18g",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1785981058087-17ad3695897f",
        alt: "Lucerne's Chapel Bridge with flowers and distant mountains",
        caption: "Chapel Bridge, Lucerne",
        photographer: "Meg von Haartman",
        photographerUrl: "https://unsplash.com/@traveleroohlala",
        photoPage: "https://unsplash.com/photos/lucernes-chapel-bridge-adorned-with-flowers-tower-and-distant-mountains-3RGNcA_gm_Q",
      },
      {
        src: "https://images.unsplash.com/photo-1514970746-d4a465d514d0",
        alt: "A red train crossing the mountains",
        caption: "Mountain railway",
        photographer: "Johannes Hofmann",
        photographerUrl: "https://unsplash.com/@quicksand",
        photoPage: "https://unsplash.com/photos/approaching-red-train-across-mountains-PM5a_R83-YQ",
      },
      {
        src: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95",
        alt: "Houses below a mountain",
        caption: "Alpine village",
        photographer: "Ricardo Gomez Angel",
        photographerUrl: "https://unsplash.com/@rgaleriacom",
        photoPage: "https://unsplash.com/photos/mountain-and-houses-58uZCE8zrdk",
      },
      {
        src: "https://images.unsplash.com/photo-1788042379624-2d8d69a95b4d",
        alt: "A church and houses in a Swiss Alps valley",
        caption: "Swiss Alps valley",
        photographer: "Karsten Winegeart",
        photographerUrl: "https://unsplash.com/@_karsten",
        photoPage: "https://unsplash.com/photos/church-and-houses-in-swiss-alps-pZgu1rOyONc",
      },
      {
        src: "https://images.unsplash.com/photo-1530638458177-fcc275860f8b",
        alt: "Cattle grazing in an alpine meadow",
        caption: "Alpine meadow",
        photographer: "Daniel Seßler",
        photographerUrl: "https://unsplash.com/@danielsessler",
        photoPage: "https://unsplash.com/photos/white-cattle-eating-grass-during-daytime-MyO9JWkPq60",
      },
    ],
  },
  // United Kingdom
  uk: {
    hero: {
      src: "https://images.unsplash.com/photo-1561234311-a9e16fa60b25",
      alt: "Aerial view of Tower Bridge and the River Thames",
      caption: "Tower Bridge, London",
      photographer: "Sander Crombach",
      photographerUrl: "https://unsplash.com/@sandercrombach",
      photoPage: "https://unsplash.com/photos/tower-bridge-and-river-thames-london-6b3r1WAjPBI",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1486299267070-83823f5448dd",
        alt: "Big Ben at night",
        caption: "Big Ben, London",
        photographer: "Marcin Nowak",
        photographerUrl: "https://unsplash.com/@marcin",
        photoPage: "https://unsplash.com/photos/big-ben-london-iXqTqC-f6jI",
      },
      {
        src: "https://images.unsplash.com/photo-1488747279002-c8523379faaa",
        alt: "A red double-decker bus passing the Palace of Westminster",
        caption: "Westminster, London",
        photographer: "Aron Van de Pol",
        photographerUrl: "https://unsplash.com/@aronvandepol",
        photoPage: "https://unsplash.com/photos/red-double-decker-bus-passing-palace-of-westminster-london-during-daytime-tZDtyUrYrFU",
      },
      {
        src: "https://images.unsplash.com/photo-1783739989956-6f45e04eb2a4",
        alt: "Edinburgh Castle above the city on a sunny day",
        caption: "Edinburgh Castle",
        photographer: "Onofre Quezada",
        photographerUrl: "https://unsplash.com/@recurdig",
        photoPage: "https://unsplash.com/photos/edinburgh-castle-dominates-the-city-skyline-on-a-sunny-day-rKi549UCPcA",
      },
      {
        src: "https://images.unsplash.com/photo-1772577123629-830b76944427",
        alt: "A London Underground sign with directions to Bond Street",
        caption: "London Underground",
        photographer: "Michal Hornak",
        photographerUrl: "https://unsplash.com/@itsmaikly",
        photoPage: "https://unsplash.com/photos/london-underground-sign-with-directions-to-bond-street-HjVF44sPCfM",
      },
      {
        src: "https://images.unsplash.com/photo-1569865867048-34cfce8d58fe",
        alt: "Pedestrians on Westminster Bridge",
        caption: "Westminster Bridge",
        photographer: "Alex Azabache",
        photographerUrl: "https://unsplash.com/@alexazabache",
        photoPage: "https://unsplash.com/photos/big-ben-and-westminster-bridge-london-W1Y4Y_DBGKw",
      },
    ],
  },
};

export function getCountryPhotos(id: string): CountryPhotoSet | null {
  return countryPhotos[id] ?? null;
}

export function photoSrc(photo: CountryPhoto, width: number): string {
  // Unsplash resizes on request; other sources are used as they are.
  if (!photo.src.startsWith("https://images.unsplash.com/")) return photo.src;
  return `${photo.src}?w=${width}&q=80&auto=format&fit=crop`;
}

/** "Unsplash" for Unsplash photos, otherwise the source plus its licence */
export function photoSourceLabel(photo: CountryPhoto): string {
  const name = photo.sourceName ?? "Unsplash";
  return photo.license ? `${name} (${photo.license})` : name;
}

export function withUtm(url: string): string {
  if (!url.startsWith("https://unsplash.com/")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}${UTM}`;
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function figureHtml(photo: CountryPhoto, index = 0, inGrid = false): string {
  const side = inGrid ? "grid" : index % 2 === 0 ? "right" : "left";
  const sizes = [800, 1200, 1600];
  const srcset = sizes.map((w) => `${esc(photoSrc(photo, w))} ${w}w`).join(", ");
  return (
    `<figure class="country-photo country-photo--${side}">` +
    `<img src="${esc(photoSrc(photo, 1200))}" srcset="${srcset}" sizes="(max-width: 640px) 100vw, 380px" ` +
    `alt="${esc(photo.alt)}" width="1200" height="900" loading="lazy" decoding="async" />` +
    `<figcaption><span class="country-photo__name">${esc(photo.caption)}</span>` +
    `<span>Photo by <a href="${esc(withUtm(photo.photographerUrl))}" target="_blank" rel="noopener noreferrer nofollow">${esc(photo.photographer)}</a>` +
    ` on <a href="${esc(withUtm(photo.photoPage))}" target="_blank" rel="noopener noreferrer nofollow">${esc(photoSourceLabel(photo))}</a></span>` +
    `</figcaption></figure>`
  );
}

/**
 * Places the gallery photos inside the Detailed Guide, spread evenly across the
 * sections. Each photo goes right after a section heading and floats beside
 * the text, alternating right and left. The guide text itself is not changed.
 */
export function addPhotosToGuide(html: string, photos: CountryPhoto[]): string {
  if (!html || photos.length === 0) return html;
  const ends: number[] = [];
  const re = /<\/h2>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) ends.push(m.index + m[0].length);

  // Not enough headings: put the photos after the guide.
  if (ends.length < 2) {
    return html + `<div class="country-photo-grid">` + photos.map((p, i) => figureHtml(p, i, true)).join("") + `</div>`;
  }

  const n = Math.min(photos.length, ends.length - 1);
  const inserts = new Map<number, string>();
  for (let k = 0; k < n; k++) {
    const h = Math.max(1, Math.round(((k + 1) * ends.length) / (n + 1)));
    const at = ends[Math.min(h, ends.length - 1)];
    inserts.set(at, (inserts.get(at) ?? "") + figureHtml(photos[k], k));
  }
  let out = "";
  let last = 0;
  for (const at of [...inserts.keys()].sort((a, b) => a - b)) {
    out += html.slice(last, at) + inserts.get(at);
    last = at;
  }
  out += html.slice(last);
  // More photos than sections: the rest go in a photo grid after the guide.
  const rest = photos.slice(n);
  if (rest.length === 0) return out;
  return out + `<div class="country-photo-grid">` + rest.map((p, i) => figureHtml(p, n + i, true)).join("") + `</div>`;
}

export interface PreparedGuide {
  html: string;
  sections: { id: string; title: string }[];
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&[a-z]+;/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/**
 * Adds an id to every <h2> of the Detailed Guide (for the "On this page" menu)
 * and places the photos between sections. Only markup is added; the guide
 * text is not changed.
 */
export function prepareGuide(html: string | undefined, photos: CountryPhoto[] = []): PreparedGuide {
  if (!html) return { html: "", sections: [] };
  const sections: { id: string; title: string }[] = [];
  const used = new Set<string>();
  const withIds = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (whole, attrs: string | undefined, inner: string) => {
    if (attrs && /\sid=/.test(attrs)) return whole;
    const title = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    let id = slugify(title) || `section-${sections.length + 1}`;
    while (used.has(id)) id = `${id}-${sections.length + 1}`;
    used.add(id);
    sections.push({ id, title });
    return `<h2 id="${id}"${attrs ?? ""}>${inner}</h2>`;
  });
  return { html: addPhotosToGuide(withIds, photos), sections };
}
