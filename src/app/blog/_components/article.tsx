import type { ReactNode } from "react";

import { lora } from "@/fonts/lora";

import { BackLink } from "../../_components/back-link";
import type { Post } from "../../_data/posts";

/** The frame of every article: header, body typography (for plain `h2` and `p`) and the way back. */
export function Article({ post, children }: { post: Post; children: ReactNode }) {
    return (
        <article>
            <BackLink href="/blog">Blog</BackLink>

            <header className="mt-[calc(5*var(--vh))] mb-[calc(8*var(--vh))]">
                <h1 className={`${lora.className} font-bold uppercase text-[min(10vw,calc(10*var(--vh)))] leading-[1.2]`}>
                    {post.title}
                </h1>
                <p className="mt-3 text-xs uppercase tracking-[0.3em] text-(--font)/50">{post.year}</p>
            </header>

            <div className="max-w-[38em] text-[17px] leading-[1.7] text-(--font)/85 [&_h2]:mt-[1.8em] [&_h2]:text-[clamp(24px,calc(3.2*var(--vh)),32px)] [&_h2]:leading-[1.2] [&_h2]:text-(--font) [&_p]:mt-[1em]">
                {children}
            </div>

            <div className="mt-[calc(8*var(--vh))] border-t border-(--line) pt-[calc(8*var(--vh))]">
                <BackLink href="/blog">Blog</BackLink>
            </div>
        </article>
    );
}
