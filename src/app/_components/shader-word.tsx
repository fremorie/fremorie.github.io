"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const Contours = dynamic(() => import("./contours").then((module) => module.Contours), { ssr: false });

// Shader or still image is decided once, by the width the page first loaded at, and never changes on resize
let startedOnDesktop: boolean | undefined;
const getStartedOnDesktop = () => (startedOnDesktop ??= matchMedia("(min-width: 1024px)").matches);
const getServerSnapshot = () => null;
const subscribe = () => () => {};

// The still image is the fill on every screen: phones keep it, and on desktop it shows until the shader draws
// (data-shader="on"), or for good when the browser has no WebGL. fillLetters copies it onto split letters, hence `**:`.
const still = "bg-[url(/contours-still.avif)] bg-[length:800px_300px] bg-center bg-clip-text text-transparent";
const stillOffUnderShader = "group-data-[shader=on]/word:bg-none group-data-[shader=on]/word:**:bg-none!";

export function ShaderWord({ className, children }: { className: string; children: string }) {
    const isDesktop = useSyncExternalStore(subscribe, getStartedOnDesktop, getServerSnapshot);

    return (
        <span className="group/word relative inline-block">
            <span data-word className={`${className} ${still} ${stillOffUnderShader}`}>
                {children}
                <span data-baseline className="inline-block w-0 h-0 align-baseline" />
            </span>
            {isDesktop && (
                <Contours
                    text
                    scale={2.2}
                    fill={9.8}
                    className="absolute -left-[0.15em] -top-[0.15em] w-[calc(100%+0.3em)] h-[calc(100%+0.3em)] pointer-events-none"
                />
            )}
        </span>
    );
}
