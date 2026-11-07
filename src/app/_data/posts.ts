export type Post = {
    /** The article's folder in `src/app/blog/`. */
    slug: string;
    title: string;
    year: string;
    summary: string;
};

export const kuwaharaFilter: Post = {
    slug: "kuwahara-filter",
    title: "Kuwahara filter",
    year: "2026",
    summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
};

/** The `/blog` list, newest first. */
export const posts: Post[] = [kuwaharaFilter];
