"use client"

import { useEffect, useState } from "react";
import { Skillset } from "./components/skillset";

export default function Home() {

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-6xl flex-col items-center gap-10 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <section className="grid grid-cols-12 grid-rows-12 md:grid-cols-8 md:grid-rows-8 sm:grid-cols-6 sm:grid-rows-6 border-zinc-200 dark:border-zinc-800 w-full h-full">
          {Array.from({ length: 8 }).map((_, i) =>
            <div key={i} className="aspect-square border border-zinc-200 dark:border-zinc-800">
              <p>{i}</p>
            </div>
          )}
          <div className="border border-zinc-200 dark:border-zinc-800"></div>
          <div className="col-[2/8] border border-zinc-200 dark:border-zinc-800">
            <p className="">Test</p>
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800"></div>
        </section>
        <p className="text-4xl aspect-square border border-zinc-200 dark:border-zinc-800 col-span-4">Javascript developer, focusing on front-end development.</p>
        <div className="border border-zinc-200 dark:border-zinc-800 col-span-4"></div>
        <h2>Techstacks.</h2>
        <div className="flex gap-5 w-full justify-between align-middle">
          <Skillset skill={"Javascript"} />
          <Skillset skill={"ReactJS"} />
          <Skillset skill={"NextJS"} />
          <Skillset skill={"Tailwind"} />
          <Skillset skill={"Typescript"} />
        </div>
        <div>
          <h2>Projects I've built.</h2>
        </div>
      </main>
    </div>
  );
}
