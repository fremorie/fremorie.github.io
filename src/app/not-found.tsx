import type { Metadata } from "next";

import { PageNotFound } from "./_components/page-not-found";

export const metadata: Metadata = {
    title: "Page not found — Daria Borisiak",
};

export default function NotFound() {
    return <PageNotFound />;
}
