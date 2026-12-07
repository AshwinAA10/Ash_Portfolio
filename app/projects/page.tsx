import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore selected and archived software engineering, full-stack, backend, and AI projects by Ashwin A A.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
