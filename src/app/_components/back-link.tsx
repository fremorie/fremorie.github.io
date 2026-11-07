import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowLeft } from "./svgs/arrow";

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className="label text-xs uppercase tracking-[0.3em] transition-colors hover:text-(--accent)">
            <ArrowLeft /> {children}
        </Link>
    );
}
