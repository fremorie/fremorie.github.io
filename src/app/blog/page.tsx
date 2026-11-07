import type { Metadata } from "next";
import Link from "next/link";

import { lora } from "@/fonts/lora";

import { BackLink } from "../_components/back-link";
import { posts } from "../_data/posts";

export const metadata: Metadata = {
    title: "Blog — Daria Borisiak",
};

export default function Page() {
    return (
        <>
            <BackLink href="/">Daria Borisiak</BackLink>

            <h1 className={`${lora.className} mt-[calc(5*var(--vh))] mb-[calc(8*var(--vh))] font-bold uppercase text-[min(14vw,calc(12*var(--vh)))] leading-[1.2]`}>
                Blog
            </h1>

            <ul>
                {posts.map((post) => (
                    <li key={post.slug} className="border-t border-(--line)">
                        <Link
                            href={`/blog/${post.slug}`}
                            className="group grid lg:grid-cols-12 gap-x-[calc(3*var(--vw))] gap-y-3 py-[calc(5*var(--vh))]"
                        >
                            <span className="lg:col-span-1 text-xs uppercase tracking-[0.3em] text-(--font)/50 lg:pt-[0.8em]">
                                {post.year}
                            </span>
                            <span className="lg:col-span-4 text-[clamp(28px,calc(4*var(--vh)),40px)] leading-[1.2] transition-colors duration-500 group-hover:text-(--accent)">
                                {post.title}
                            </span>
                            <span className="lg:col-span-7 text-[17px] leading-[1.6] text-(--font)/85 max-w-[34em]">
                                {post.summary}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
