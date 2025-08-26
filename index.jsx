import { useState } from "react";

function GameFrame({ src, title, aspectRatio, className ="" }) {
    return (
        <div className={`rounded-xl overflow-hidden bg-black ${className}`} style={{ height: "100%", width: "auto", aspectRatio }} >
            <iframe
                src={src}
                className="block w-full h-full border-none"
                title={title}
                loading="lazy"
                allow="autoplay; fullscreen; xr-spatial-tracking"
            />
        </div>
    );
}

export default function Portfolio() {
    const [lang, setLang] = useState("en");

    const translations = {
        en: {
            title: "My Game Development Journey",
            projects: [
                {
                    name: "Cone Collector",
                    description:
                        "A Unity project where I learned about player movement, camera systems, and sanity mechanics.",
                    learnings: [
                        "Unity scripting in C#",
                        "Cinemachine camera system",
                        "Sanity bar mechanics"
                    ],
                    iframe: "cone-collector/index.html",
                    aspectRatio: "9 / 16"
                },
                {
                    name: "Green Office Multiplayer",
                    description:
                        "Team project promoting the 17 Global Goals. My focus was networking and gameplay logic.",
                    learnings: [
                        "Team collaboration",
                        "Unity multiplayer basics",
                        "Designing serious games"
                    ],
                    iframe: "fryske-energy/index.html",
                    aspectRatio: "16 / 9"
                },
                {
                    name: "Procedural P5 Sketch",
                    description:
                        "An experiment in p5.js exploring procedural generation and visuals.",
                    learnings: ["JavaScript logic", "Creative coding", "Visual design"],
                    p5: true
                }
            ]
        },
        nl: {
            title: "Mijn Game Development Reis",
            projects: [
                {
                    name: "Zelda-achtige Top-down Game",
                    description:
                        "Een Unity project waarin ik player movement, camera systemen en sanity mechanics heb geleerd.",
                    learnings: [
                        "Unity scripting in C#",
                        "Cinemachine camerasysteem",
                        "Sanity bar mechanics"
                    ],
                    iframe: "cone-collector/index.html",
                    aspectRatio: "9 / 16"
                },
                {
                    name: "Green Office Multiplayer",
                    description:
                        "Teamproject om de 17 Global Goals te promoten. Mijn focus lag op networking en gameplay logica.",
                    learnings: [
                        "Samenwerken in team",
                        "Unity multiplayer basis",
                        "Serious game design"
                    ],
                    iframe: "cone-collector/index.html",
                    aspectRatio: "9 / 16"
                },
                {
                    name: "Procedurele P5 Sketch",
                    description:
                        "Een experiment in p5.js om procedurele generatie en visuals te onderzoeken.",
                    learnings: ["JavaScript logica", "Creative coding", "Visueel design"],
                    p5: true
                }
            ]
        }
    };

    const t = translations[lang];

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 p-6">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-bold">{t.title}</h1>
                <div className="space-x-2">
                    <button
                        onClick={() => setLang("en")}
                        className={`px-4 py-1 rounded-xl shadow ${
                            lang === "en" ? "bg-blue-500 text-white" : "bg-white"
                        }`}
                    >
                        EN
                    </button>
                    <button
                        onClick={() => setLang("nl")}
                        className={`px-4 py-1 rounded-xl shadow ${
                            lang === "nl" ? "bg-blue-500 text-white" : "bg-white"
                        }`}
                    >
                        NL
                    </button>
                </div>
            </div>

            <div className="timeline flex flex-col space-y-20">
                {t.projects.map((p, i) => (
                    <div
                        key={i}
                        className={`timeline-item flex flex-col md:flex-row items-center md:space-x-10 px-4 sm:px-6 md:px-25 ${
                            i % 2 === 1 ? "md:flex-row-reverse" : ""
                        }`}
                    >
                        {<div className="project-view w-auto md:flex-none bg-white shadow rounded-2xl overflow-hidden flex justify-center">
                            {p.iframe && (
                                <GameFrame src={p.iframe} title={p.name} aspectRatio={p.aspectRatio} />
                            )}
                            {p.p5 && (
                                <div className="w-full h-[400px] flex items-center justify-center bg-gray-200">
                                    <p className="text-gray-600">p5.js sketch placeholder</p>
                                </div>
                            )}
                        </div>}

                        <div className="project-info w-full md:flex-1 md:min-w-0 mt-6 md:mt-0">
                            <h2 className="text-2xl font-semibold mb-2">{p.name}</h2>
                            <p className="mb-4">{p.description}</p>
                            <ul className="list-disc pl-5 space-y-1">
                                {p.learnings.map((l, j) => (
                                    <li key={j}>{l}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}