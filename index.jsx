import { useState } from "react";
import { titles, getProjects } from "./src/data/games.js";
import GameFrame from "./src/components/GameFrame.jsx";
import 'flag-icons/css/flag-icons.min.css';


export default function Portfolio() {
    const [lang, setLang] = useState("en");

    const languages = [
        { code: "en", label: "EN", flag: "gb"},
        { code: "nl", label: "NL", flag: "nl"}
    ];
    const currentLang = languages.find(l => l.code === lang) ?? languages[0];

    const projects = getProjects(lang);
    const pageTitle = titles[lang] ?? titles.en;

    const nextLang = lang === "en" ? "nl" : "en";
    const nextFlag = nextLang === "nl" ? "nl" : "gb";
    const nextLabel = nextLang.toUpperCase();

    return (
        <div className="bg-neutral-950 text-gray-100" >
            <div className="flex justify-items-stretch items-center">
                <div className="w-1/2 flex flex-col justify-center items-start p-15 align-self-start">
                    <h1 className="text-4xl font-semibold mb-3">Hoi! I'm Leon Moelker</h1>
                    <p className="text-2xl">I'm an aspiring game developer looking to inspire people with history.</p>
                </div>
                <div
                    className="w-125 aspect-square text-white p-4 rounded-xl shadow-lg ml-auto"
                    style={{
                        backgroundImage: "url('media/profile.jpg')",
                        backgroundSize: "cover",
                        backgroundPosition: "top center",
                    }}
                >
                </div>
            </div>
            <div className="min-h-screen p-6">
                <div className="flex justify-between items-center mb-10">
                    <h1 className="text-3xl font-bold">{pageTitle}</h1>

                    {/* Language Switcher */}
                    <button
                        type="button"
                        onClick={() => setLang(nextLang)}
                        className="inline-flex items-center gap-2 px-3 py-1.5"
                        title={`Switch to ${nextLabel}`}
                        aria-label={`Switch to ${nextLabel}`}
                    >
                        <span className={`fi fi-${nextFlag} rounded-md text--4xl`} aria-hidden="true" />
                        <span className="font-semibold text-white text-2xl">{nextLabel}</span>
                    </button>
                </div>

                {/* ====== Projects ====== */}
                <div className="timeline flex flex-col space-y-20">
                    {projects.map((p, i) => (
                        <div
                            key={i}
                            className={`timeline-item flex flex-col md:flex-row items-center md:space-x-10 px-4 sm:px-6 md:px-25 ${
                                i % 2 === 1 ? "md:flex-row-reverse" : ""
                            }`}
                        >
                            <div className={`project-view w-auto md:flex-none bg-white shadow rounded-2xl border-4 border-gray-600 overflow-hidden flex justify-center ${p.height}`}>
                                <GameFrame
                                    src={p.iframe}
                                    title={p.name}
                                    aspectRatio={p.aspectRatio}
                                    thumbnail={p.thumbnail}
                                />
                            </div>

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
        </div>
    );
}