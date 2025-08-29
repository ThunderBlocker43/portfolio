// src/data/games.js

class Game {
  constructor({ slug, iframe, height = 100, aspectRatio, thumbnail, locales }) {
    this.slug = slug;
    this.iframe = iframe;
    this.height = height;
    this.aspectRatio = aspectRatio;
    this.thumbnail = thumbnail;
    this.locales = locales; // { en: {...}, nl: {...} }
  }

  // OOP: expose a single method to read UI-ready data with sensible fallbacks
  toView(lang = "en") {
    const l = this.locales[lang] ?? this.locales.en ?? {};
    return {
      name: l.name ?? this.slug,
      description: l.description ?? "",
      learnings: Array.isArray(l.learnings) ? l.learnings : [],
      iframe: this.iframe,
      height: this.height,
      aspectRatio: this.aspectRatio,
      thumbnail: this.thumbnail
    };
  }
}

// Titles per language (can grow without touching UI)
export const titles = {
  en: "My Game Development Journey",
  nl: "Mijn Game Development Reis"
};

// Single source of truth for games
const catalog = [
  new Game({
    slug: "cone-collector",
    iframe: "games/cone-collector/index.html",
    height: "h-72 sm:h-80 md:h-96",
    aspectRatio: "9 / 16",
    thumbnail: "games/cone-collector/thumbnail.png",
    locales: {
      en: {
        name: "Cone Collector",
        description:
          "One week Game Jam project where I learned how to create a 2D game concept and programed its functionalities in a short timeframe.",
        learnings: ["Creating a concept with a given object and theme", "Creating for mobile devices", "Directing the creative process", "Programming under a time constraint"]
      },
      nl: {
        name: "Cone Collector",
        description:
          "Game Jam project van een week waarin ik het maken van een 2D gameconcept en de functionaliteiten ervan programmeerde in een korte tijdspanne.",
        learnings: ["Een concept maken met een bepaald object en een thema", "Programmeren voor mobiele apparaten", "Directie van het creatieve proces", "Programmeren onder een tijdbeperking"]
      }
    }
  }),
  new Game({
    slug: "fryske-energy",
    iframe: "games/fryske-energy/index.html",
    height: "h-54 sm:h-60 md:h-72",
    aspectRatio: "16 / 9",
    thumbnail: "games/fryske-energy/thumbnail.png",
    locales: {
      en: {
        name: "Fryske Energy",
        description:
          "A 3D builder simulation game where you replace fossil fuel power plants with renewable energy sources.",
        learnings: ["3D game development", "Simple map generation", "Shop system", "Building system"]
      },
      nl: {
        name: "Fryske Energie",
        description:
          "Een 3D builder simulatiegame waarin je fossiele stroom vervangt door groene energiebronnen.",
        learnings: ["3D game development", "Eenvoudige map generatie", "Winkelsysteem", "Bouwsysteem"]
      }
    }
  }),
  new Game({
    slug: "blockbuster-escaperoom",
    iframe: "games/blockbuster-escaperoom/index.html",
    height: "h-54 sm:h-60 md:h-72",
    aspectRatio: "16 / 9",
    thumbnail: "games/blockbuster-escaperoom/thumbnail.png",
    locales: {
      en: {
        name: "Mexican Standoff mini-game",
        description:
          "As part of an escape room with a Blockbuster theme, this game was a test of my ability to create video games without depending on a specific game engine or framework. Rather, I made use of the p5.js to make this retro-styled mini-game.",
        learnings: ["JavaScript logic", "Creative coding", "Visual design", "From scratch"]
      },
      nl: {
        name: "Mexicaanse Standoff mini-game",
        description:
          "Dit spel was een onderdeel van een escaperoom met een Blockbuster thema, dit spel was een test van mijn vaardigheid om videogames te bouwen zonder afhankelijk te zijn van een specifieke game engine of framework. In plaats daarvan heb ik gebruik gemaakt van p5.js om deze retro mini-game te maken.",
        learnings: ["JavaScript logica", "Creative coding", "Visueel design", "Vanuit niets"]
      }
    }
  })
];

// Helper the UI calls to get normalized, localized data
export function getProjects(lang = "en") {
  return catalog.map((g) => g.toView(lang));
}