import Image from "next/image";

import { Underline } from "./strokes";
import { ExternalLink } from "./external-link";
import type { Project } from "../_data/projects";

export const shadow = "shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)]";

// Both need a `.group` ancestor: hovering a `.project` link inside it triggers the hover state of both.
export function Cover({ project, sizes, className }: { project: Project; sizes: string; className: string }) {
    return (
        <ExternalLink href={project.href} className={`project lean relative block overflow-hidden ${shadow} ${className}`}>
            <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes={sizes}
                className="object-cover transition-[scale] duration-700 ease-out group-has-[.project:hover]:scale-[1.03]"
            />
        </ExternalLink>
    );
}

export function Title({ project, className }: { project: Pick<Project, "title" | "href">; className: string }) {
    return (
        <ExternalLink
            href={project.href}
            className={`project relative inline-block leading-[1.2] transition-colors duration-500 group-has-[.project:hover]:text-(--accent) ${className}`}
        >
            {project.title}
            <Underline className="absolute -bottom-[0.15em] left-0 w-full origin-left scale-x-0 transition-[scale] duration-700 group-has-[.project:hover]:scale-x-100" />
        </ExternalLink>
    );
}
