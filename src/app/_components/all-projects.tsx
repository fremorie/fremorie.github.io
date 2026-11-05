"use client";

import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { lora } from "@/fonts/lora";

import { shadow, Title } from "./project-card";
import { ExternalLink } from "./external-link";
import { Arrow, ArrowLeft } from "./svgs/arrow";
import { allProjects, type ProjectRow } from "../_data/projects";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AllProjects() {
    const containerRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            gsap.set(containerRef.current, { visibility: "visible" });

            const mm = gsap.matchMedia(containerRef);

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.timeline()
                    .from(".label", { opacity: 0, duration: 0.6 })
                    .from("h1", { opacity: 0, y: 30, duration: 0.8 }, "<");

                gsap.set(".reveal", { opacity: 0, y: 40 });
                ScrollTrigger.batch(".reveal", {
                    start: "top 90%",
                    once: true,
                    onEnter: (items) => {
                        // After a reload further down the page, or a fast scroll, everything above the screen
                        // "enters" at once. Don't make the visible items wait for those in the stagger.
                        const passed = items.filter((item) => item.getBoundingClientRect().bottom <= 0);
                        const visible = items.filter((item) => !passed.includes(item));

                        gsap.set(passed, { opacity: 1, y: 0 });
                        gsap.to(visible, { opacity: 1, y: 0, stagger: 0.1, duration: 0.9, ease: "power3.out" });
                    },
                });
            });
        },
        { scope: containerRef }
    );

    return (
        <section ref={containerRef} className="invisible p-4 sm:p-6 lg:p-10">
            <div className="border-2 border-(--line) px-6 py-[calc(8*var(--vh))] lg:px-[calc(5*var(--vw))]">
                <div className="mx-auto lg:max-w-[calc(90*var(--vw))]">
                    <BackLink />

                    <h1 className={`${lora.className} mt-[calc(5*var(--vh))] mb-[calc(8*var(--vh))] font-bold uppercase text-[min(14vw,calc(12*var(--vh)))] leading-[1.2]`}>
                        Projects
                    </h1>

                    {allProjects.map((project, i) => (
                        <Row key={project.title} project={project} aboveFold={i === 0} />
                    ))}

                    <div className="border-t border-(--line) pt-[calc(8*var(--vh))]">
                        <BackLink />
                    </div>
                </div>
            </div>
        </section>
    );
}

function Row({ project, aboveFold }: { project: ProjectRow; aboveFold: boolean }) {
    return (
        <article className="group border-t border-(--line) py-[calc(8*var(--vh))] grid lg:grid-cols-12 gap-x-[calc(3*var(--vw))] gap-y-8">
            <div className="reveal lg:col-span-4">
                <h2>
                    <Title project={project} className="text-[clamp(28px,calc(4*var(--vh)),40px)]" />
                </h2>
                <p className="mt-3 text-xs uppercase tracking-[0.3em]">
                    <span className="text-(--font)/50">{project.year} · </span>
                    <ExternalLink href={project.href} className="transition-colors hover:text-(--accent)">
                        live <Arrow />
                    </ExternalLink>
                    <span className="text-(--font)/50"> · </span>
                    <ExternalLink href={project.source} className="transition-colors hover:text-(--accent)">
                        src <Arrow />
                    </ExternalLink>
                </p>
                <p className="mt-4 text-[17px] leading-[1.6] text-(--font)/85 max-w-[34em]">
                    <About text={project.about} />
                </p>
                <p className="mt-4 text-[11px] leading-[1.9] uppercase tracking-[0.25em] text-(--font)/60 max-w-[44em]">
                    {/* Non-breaking spaces, so a line only wraps between tools and never starts with a dot. */}
                    {project.stack.map((tool) => tool.replaceAll(" ", "\u00A0")).join("\u00A0· ")}
                </p>
            </div>

            <div
                className="lg:col-span-8 self-start grid grid-cols-2 sm:grid-cols-[repeat(var(--columns),minmax(0,1fr))] sm:grid-rows-[repeat(var(--rows),minmax(0,1fr))] sm:aspect-(--mosaic) gap-3 lg:gap-[calc(1.2*var(--vw))]"
                style={{
                    "--columns": project.columns ?? 12,
                    "--rows": project.rows,
                    "--mosaic": project.shots.some((shot) => shot.ratio) ? "auto" : `12 / ${project.rows}`,
                }}
            >
                {project.shots.map((shot) => (
                    <div
                        key={shot.src}
                        className={`reveal relative aspect-[4/3] sm:aspect-auto max-sm:first:col-span-2 max-sm:even:last:col-span-2 sm:[grid-area:var(--area)] ${shadow}`}
                        style={{ "--area": shot.area, aspectRatio: shot.ratio }}
                    >
                        <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            loading={aboveFold ? "eager" : undefined}
                            sizes="(min-width: 1024px) 45vw, 100vw"
                            className="object-cover"
                            style={{ objectPosition: shot.position }}
                        />
                    </div>
                ))}
            </div>
        </article>
    );
}

function About({ text }: { text: string }) {
    // Splitting on the capture groups gives [text, label, url, text, label, url, text…].
    const parts = text.split(/\[(.+?)\]\((.+?)\)/);

    return parts.map((part, i) => {
        if (i % 3 === 0) return part;
        if (i % 3 === 2) return null;
        return (
            <ExternalLink
                key={part}
                href={parts[i + 1]}
                className="underline underline-offset-3 transition-colors hover:text-(--accent)"
            >
                {part}
            </ExternalLink>
        );
    });
}

function BackLink() {
    return (
        <Link href="/" className="label text-xs uppercase tracking-[0.3em] transition-colors hover:text-(--accent)">
            <ArrowLeft /> Daria Borisiak
        </Link>
    );
}
