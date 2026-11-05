"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const Contours = dynamic(() => import("./contours").then((module) => module.Contours), { ssr: false });

// Shader or still image is decided once, by the width the page first loaded at, and never changes on resize.
let startedOnDesktop: boolean | undefined;
const getStartedOnDesktop = () => (startedOnDesktop ??= matchMedia("(min-width: 1024px)").matches);
const getServerSnapshot = () => null;
const subscribe = () => () => {};

// The server doesn't know the width, so until hydration only CSS can pick the still for phones.
const stillOnSmallScreens =
    "max-lg:bg-[url(/contours-still.avif)] max-lg:bg-[length:800px_300px] max-lg:bg-center max-lg:bg-clip-text max-lg:text-transparent";
const still = "bg-[url(/contours-still.avif)] bg-[length:800px_300px] bg-center bg-clip-text text-transparent";

export function ShaderWord({ className, children }: { className: string; children: string }) {
    const isDesktop = useSyncExternalStore(subscribe, getStartedOnDesktop, getServerSnapshot);
    const fill = isDesktop === null ? stillOnSmallScreens : isDesktop ? "" : still;

    return (
        <span className="group/word relative inline-block">
            <span data-word className={`${className} ${fill} group-data-[shader=on]/word:text-transparent`}>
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
