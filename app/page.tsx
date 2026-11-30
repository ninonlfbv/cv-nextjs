import Image from "next/image";
import cvData from "../data/cv.json";
import type { CvData } from "../types/cv";

const cv: CvData = cvData;
const basePath = "/cv-nextjs";

export default function Home() {
  return (
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
          {/* Colonne gauche : Carte Profil/Infos séparée de la Carte Formations */}
          <div className="space-y-8">
            <aside className="space-y-7 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <header className="flex flex-col items-center text-center">
                {cv.profile.photo && (
                    <div className="mb-4 rounded-full bg-emerald-800/10 p-1 dark:bg-emerald-400/10">
                      <Image
                          src={`${basePath}${cv.profile.photo}`}
                          alt={`Photo de profil de ${cv.profile.fullName}`}
                          width={136}
                          height={136}
                          loading="eager"
                          className="h-34 w-34 rounded-full border border-emerald-800/20 object-cover dark:border-emerald-400/30"
                      />
                    </div>
                )}
                <h1 className="text-2xl font-extrabold tracking-tight text-[#67645e] dark:text-stone-100">
                  {cv.profile.fullName}
                </h1>
                <p className="mt-1.5 inline-block rounded-full bg-emerald-800/10 px-3 py-0.5 text-xs font-semibold tracking-wide text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-400">
                  {cv.profile.title}
                </p>
                {cv.profile.summary && (
                    <p className="mt-3.5 text-sm leading-relaxed text-[#67645e] dark:text-stone-300">
                      {cv.profile.summary}
                    </p>
                )}
              </header>

              {/* Infos & Contact */}
              <section
                  aria-labelledby="contact-heading"
                  className="border-t border-stone-200 pt-5 dark:border-stone-800"
              >
                <h2
                    id="contact-heading"
                    className="mb-3 border-l-2 border-emerald-800 pl-2.5 text-xs font-bold tracking-widest text-[#67645e] uppercase dark:border-emerald-400 dark:text-stone-300"
                >
                  Informations &amp; Contact
                </h2>
                <ul className="space-y-2 text-sm text-[#67645e] dark:text-stone-300">
                  <li>{cv.profile.age} ans</li>
                  <li>{cv.profile.location}</li>
                  <li className="capitalize">{cv.profile.mobility}</li>
                  <li>
                    <a
                        href={`tel:${cv.profile.contact.phone.replace(/\s+/g, "")}`}
                        className="underline decoration-stone-300 underline-offset-4 transition-colors hover:text-emerald-800 hover:decoration-emerald-800 dark:decoration-stone-700 dark:hover:text-emerald-400 dark:hover:decoration-emerald-400"
                    >
                      {cv.profile.contact.phone}
                    </a>
                  </li>
                  <li>
                    <a
                        href={`mailto:${cv.profile.contact.email}`}
                        className="break-all underline decoration-stone-300 underline-offset-4 transition-colors hover:text-emerald-800 hover:decoration-emerald-800 dark:decoration-stone-700 dark:hover:text-emerald-400 dark:hover:decoration-emerald-400"
                    >
                      {cv.profile.contact.email}
                    </a>
                  </li>
                  <li className="flex flex-wrap gap-2 pt-1.5">
                    {cv.profile.contact.github && (
                        <a
                            href={cv.profile.contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md border border-emerald-800/25 bg-emerald-800/5 px-2.5 py-1 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-800 hover:text-white dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-400 dark:hover:bg-emerald-400 dark:hover:text-stone-950"
                        >
                          GitHub
                        </a>
                    )}
                    {cv.profile.contact.linkedin && (
                        <a
                            href={cv.profile.contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md border border-emerald-800/25 bg-emerald-800/5 px-2.5 py-1 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-800 hover:text-white dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-400 dark:hover:bg-emerald-400 dark:hover:text-stone-950"
                        >
                          LinkedIn
                        </a>
                    )}
                  </li>
                </ul>
              </section>

              {/* Langues */}
              <section
                  aria-labelledby="languages-heading"
                  className="border-t border-stone-200 pt-5 dark:border-stone-800"
              >
                <h2
                    id="languages-heading"
                    className="mb-3 border-l-2 border-emerald-800 pl-2.5 text-xs font-bold tracking-widest text-[#67645e] uppercase dark:border-emerald-400 dark:text-stone-300"
                >
                  Langues
                </h2>
                <ul className="space-y-2 text-sm">
                  {cv.languages.map((lang) => (
                      <li
                          key={lang.name}
                          className="flex items-baseline justify-between gap-2 rounded-lg bg-stone-50 px-3 py-1.5 dark:bg-stone-950/60"
                      >
                    <span className="font-semibold text-[#67645e] dark:text-stone-200">
                      {lang.name}
                    </span>
                        <span className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
                      {lang.level}
                    </span>
                      </li>
                  ))}
                </ul>
              </section>

              {/* Centres d'intérêt */}
              <section
                  aria-labelledby="interests-heading"
                  className="border-t border-stone-200 pt-5 dark:border-stone-800"
              >
                <h2
                    id="interests-heading"
                    className="mb-3 border-l-2 border-emerald-800 pl-2.5 text-xs font-bold tracking-widest text-[#67645e] uppercase dark:border-emerald-400 dark:text-stone-300"
                >
                  Centres d&apos;intérêt
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {cv.interests.map((interest) => (
                      <li
                          key={interest}
                          className="rounded-full border border-stone-200/80 bg-stone-100 px-3 py-1 text-xs font-medium text-[#67645e] capitalize dark:border-stone-700/70 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {interest}
                      </li>
                  ))}
                </ul>
              </section>
            </aside>

            {/* Carte dédiée : Formations */}
            <section
                aria-labelledby="education-heading"
                className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="mb-4 border-b border-stone-200 pb-3 dark:border-stone-800">
                <h2
                    id="education-heading"
                    className="border-l-4 border-emerald-800 pl-3 text-base font-extrabold tracking-tight text-[#67645e] dark:border-emerald-400 dark:text-stone-100"
                >
                  Formations
                </h2>
              </div>
              <div className="space-y-4">
                {cv.education.map((edu) => (
                    <article
                        key={edu.degree}
                        className="border-l-2 border-emerald-800/40 pl-3.5 dark:border-emerald-400/40"
                    >
                  <span className="inline-block text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                    {edu.period}
                  </span>
                      <h3 className="mt-0.5 text-sm font-bold text-[#67645e] dark:text-stone-100">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#67645e] dark:text-stone-300">
                        {edu.institution}
                      </p>
                      {edu.details && (
                          <p className="mt-1 text-xs text-[#67645e] capitalize dark:text-stone-400">
                            {edu.details}
                          </p>
                      )}
                    </article>
                ))}
              </div>
            </section>
          </div>

          {/* Colonne droite : Stage et Projets + Compétences */}
          <div className="space-y-8 lg:col-span-2">
            {/* Expériences et Projets */}
            <section
                aria-labelledby="projects-heading"
                className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="mb-5 flex items-center justify-between border-b border-stone-200 pb-3 dark:border-stone-800">
                <h2
                    id="projects-heading"
                    className="border-l-4 border-emerald-800 pl-3 text-lg font-extrabold tracking-tight text-[#67645e] dark:border-emerald-400 dark:text-stone-100"
                >
                  Stage et Projets
                </h2>
              </div>
              <div className="space-y-4">
                {cv.experiencesAndProjects.map((item) => (
                    <article
                        key={`${item.title}-${item.period}`}
                        className="rounded-xl border border-stone-200/70 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-950/50"
                    >
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-base font-bold text-[#67645e] dark:text-stone-100">
                          {item.title}
                        </h3>
                        <span className="w-fit shrink-0 rounded-full bg-emerald-800/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-400">
                      {item.period}
                    </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-[#67645e] dark:text-stone-300">
                        {item.description}
                      </p>
                    </article>
                ))}
              </div>
            </section>

            {/* Compétences */}
            <section
                aria-labelledby="skills-heading"
                className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="mb-5 flex items-center justify-between border-b border-stone-200 pb-3 dark:border-stone-800">
                <h2
                    id="skills-heading"
                    className="border-l-4 border-emerald-800 pl-3 text-lg font-extrabold tracking-tight text-[#67645e] dark:border-emerald-400 dark:text-stone-100"
                >
                  Compétences
                </h2>
              </div>
              <div className="space-y-5">
                {cv.skills.map((group) => (
                    <div key={group.category}>
                      <h3 className="mb-2.5 text-xs font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-400">
                        {group.category}
                      </h3>
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                            <li
                                key={skill.name}
                                className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-sm font-medium text-[#67645e] transition-colors hover:border-emerald-800/40 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200 dark:hover:border-emerald-400/40"
                            >
                              {skill.icon && (
                                  <img
                                      src={`${basePath}${skill.icon}`}
                                      alt=""
                                      width={18}
                                      height={18}
                                      className="h-4.5 w-4.5 shrink-0 object-contain"
                                  />
                              )}
                              <span>{skill.name}</span>
                            </li>
                        ))}
                      </ul>
                    </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
  );
}