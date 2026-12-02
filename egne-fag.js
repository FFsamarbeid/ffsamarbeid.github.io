// Fagene som bare ligger i FFsamarbeid. Fellesfag-fagene hentes automatisk.
// Ny lenke: lim inn en linje mellom [ ] etter "ressurser" i riktig tema:
//   { "type": "Lenke", "tittel": "Navn", "tekst": "Kort forklaring", "lenke": "https://..." }
// Filer trenger ikke føres opp her. Se kolleger/LES-MEG.md.

const EGNE_FAG = [
  {
    "id": "norsk",
    "tema": [
      {
        "id": "arsplan",
        "navn": "Årsplaner",
        "tekst": "Årsplaner fra kolleger.",
        "ressurser": []
      }
    ]
  },
  {
    "id": "engelsk",
    "navn": "Engelsk",
    "farge": "#6b2a6e",
    "tekst": "English for work, study and everyday life.",
    "tema": [
      {
        "id": "working-life",
        "navn": "Working life",
        "tekst": "Vocabulary and communication at work.",
        "ressurser": []
      },
      {
        "id": "speaking",
        "navn": "Speaking and listening",
        "tekst": "Conversations and presentations.",
        "ressurser": []
      },
      {
        "id": "writing",
        "navn": "Reading and writing",
        "tekst": "Understanding and writing texts.",
        "ressurser": []
      },
      {
        "id": "culture",
        "navn": "Culture and society",
        "tekst": "The English-speaking world.",
        "ressurser": []
      }
    ]
  },
  {
    "id": "geografi",
    "navn": "Geografi",
    "farge": "#2f6130",
    "tekst": "Natur, mennesker og ressurser.",
    "tema": [
      {
        "id": "landskap",
        "navn": "Landskap og naturprosesser",
        "tekst": "Hvordan landskapet blir formet.",
        "ressurser": []
      },
      {
        "id": "krefter",
        "navn": "Indre og ytre krefter",
        "tekst": "Krefter i og på jorda som former landskapet.",
        "ressurser": [
          {
            "type": "Oppdrag",
            "tittel": "Tema 3: Indre og ytre krefter",
            "tekst": "Videooppgave: Velg et landskap.",
            "lenke": "https://tema3-geo.netlify.app/"
          }
        ]
      },
      {
        "id": "klima",
        "navn": "Vær og klima",
        "tekst": "Klimasystemet og klimaendringer.",
        "ressurser": []
      },
      {
        "id": "befolkning",
        "navn": "Befolkning og flytting",
        "tekst": "Hvor folk bor, og hvorfor de flytter.",
        "ressurser": []
      },
      {
        "id": "ressurser",
        "navn": "Ressurser og bærekraft",
        "tekst": "Arealbruk, næringer og naturressurser.",
        "ressurser": []
      }
    ]
  },
  {
    "id": "kroppsoving",
    "navn": "Kroppsøving",
    "farge": "#0f5c63",
    "tekst": "Bevegelse, trening, friluftsliv og helse.",
    "tema": [
      {
        "id": "aktivitet",
        "navn": "Bevegelsesaktiviteter",
        "tekst": "Lek, idrett, dans og samarbeid.",
        "ressurser": []
      },
      {
        "id": "trening",
        "navn": "Trening og helse",
        "tekst": "Planlegging av egen trening.",
        "ressurser": []
      },
      {
        "id": "friluftsliv",
        "navn": "Friluftsliv",
        "tekst": "Ferdsel og opphold i naturen.",
        "ressurser": []
      },
      {
        "id": "ergonomi",
        "navn": "Arbeidsstillinger og belastning",
        "tekst": "Ta vare på kroppen i yrket.",
        "ressurser": []
      }
    ]
  }
];

const EGNE_TEGN = {
  "engelsk": "M5 8h26v18H17l-7 6v-6H5z M31 18h12v18h-5v6l-7-6H19v-4",
  "geografi": "M24 43a19 19 0 1 0 0-38 19 19 0 0 0 0 38z M5 24h38 M24 5c-12 11-12 27 0 38 M24 5c12 11 12 27 0 38",
  "kroppsoving": "M3 39 17 16l8 12 6-8 14 19z M35 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"
};
