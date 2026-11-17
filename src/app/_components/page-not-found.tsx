'use client'

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

import { lora } from "@/fonts/lora";

import { BackLink } from "./back-link";
import { ShaderWord } from "./shader-word";
import { fillLetters } from "../_utils/fillLetters";
import { roomyMasks } from "../_utils/roomyMasks";

gsap.registerPlugin(useGSAP, SplitText);

export function PageNotFound() {
    const containerRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            gsap.set(containerRef.current, { visibility: "visible" });

            const mm = gsap.matchMedia(containerRef);
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const split = SplitText.create(".code", { type: "chars", mask: "chars" });
                roomyMasks(split.masks);
                fillLetters(split.chars);

                gsap.timeline()
                    .from(split.chars, { yPercent: 130, stagger: 0.04, duration: 0.9, ease: "circ.inOut" })
                    .from(".intro", { opacity: 0, y: 20, duration: 0.8 }, "-=0.3")
                    .from(".label", { opacity: 0, duration: 0.6 }, "<");
            });
        },
        { scope: containerRef }
    );

    return (
        <main
            ref={containerRef}
            className="invisible relative h-svh overflow-hidden flex flex-col items-center justify-center gap-[calc(7*var(--vh))] pb-[calc(9*var(--vh))]"
        >
            <h1 className={`${lora.className} text-[min(calc(30*var(--vh)),38vw)] leading-[1.1]`}>
                <ShaderWord className="code font-bold">404</ShaderWord>
            </h1>

            <div className="flex flex-col items-center gap-[calc(5*var(--vh))]">
                <p className="intro text-[max(1rem,calc(2.6*var(--vh)))] leading-[1.7] max-w-[30em] text-center text-balance px-6">
                    Looks like there is no such page... Sorry&nbsp;:(
                </p>
                <BackLink href="/">Return home</BackLink>
            </div>
        </main>
    );
}
