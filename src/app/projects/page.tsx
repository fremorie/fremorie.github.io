import type { Metadata } from "next";

import { AllProjects } from "../_components/all-projects";

export const metadata: Metadata = {
    title: "Projects — Daria Borisiak",
};

export default function Page() {
    return <AllProjects />;
}
