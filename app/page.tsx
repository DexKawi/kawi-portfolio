"use client"

import Image from "next/image";
import gsap from "gsap";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export default function Home() {
  const twirl = useRef(null)

  useGSAP(() => {
    gsap.fromTo(twirl.current,
      { y: 0, rotation: "+=360", duration: 3 },
      { y: 400, rotation: "+=360", duration: 3 })
  })


  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-(--background)">
      <main className="flex min-h-screen w-full max-w-6xl flex-col items-center gap-10 py-32 px-4 md:px-8 lg:px-16 bg-white dark:bg-(--background) sm:items-start">
        <div className="box bg-amber-400 rounded-2xl p-10 text-black font-bold" ref={twirl}>Test</div>
        <section className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 border-zinc-200 dark:border-zinc-800 w-full h-full">
          <div className="col-span-8 border py-6 border-zinc-200 dark:border-zinc-800">
            <div className="relative flex flex-col items-center gap-5 p-5 sm:p-10 md:p-20">
              <h1 className="text-6xl md:text-8xl text-center font-medium tracking-tighter">Hi, I am Kawi!</h1>
              <p className="text-4xl md:text-6xl px-2 text-center font-light tracking-tighter">Web developer, focusing on front-end development.</p>
              <div className="flex flex-wrap justify-center gap-5">
                <Image src="javascript-logo.svg" alt="javascript-logo" width={120} height={120} className="rounded-sm w-[80px] h-[80px] md:w-[120px] md:h-[120px]"></Image>
                <Image src="nextjs-logo.svg" alt="nextjs-logo" width={120} height={120} className="rounded-sm bg-[#d6d6d6] w-[80px] h-[80px] md:w-[120px] md:h-[120px] p-2"></Image>
                <Image src="react-logo.svg" alt="nextjs-logo" width={120} height={120} className="rounded-sm bg-(--icon-bg-black) w-[80px] h-[80px] md:w-[120px] md:h-[120px]"></Image>
                <Image src="tailwind-logo.svg" alt="nextjs-logo" width={120} height={120} className="rounded-sm bg-(--icon-bg-black) w-[80px] h-[80px] md:w-[120px] md:h-[120px] p-2"></Image>
                <Image src="mysql-logo.svg" alt="nextjs-logo" width={120} height={120} className="rounded-sm bg-(--icon-bg-black) w-[80px] h-[80px] md:w-[120px] md:h-[120px] p-2"></Image>
              </div>
              <div className="absolute -bottom-5 md:bottom-0 -right-3 overflow-visible">
                <p className="text-xl md:text-4xl text-[#fff1c2]">{"{ These are \n\ my techstacks!}"}</p>
              </div>
            </div>
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 col-span-4 p-4">
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 col-span-4 p-4">
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 col-span-4 p-4">
            <h2 className="text-sm md:text-2xl">Projects</h2>
            <p>These are my projects I made thorough my coding journey for the past year</p>
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 col-span-4 p-4">
            <h2 className="text-sm md:text-2xl">Techstacks.</h2>
            <p>I have experience in these stacks. </p>
          </div>
        </section>
      </main>
    </div >
  );
}
