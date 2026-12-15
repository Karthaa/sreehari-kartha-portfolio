import { buddy2trade } from "./buddy2trade";
import { harvestLens } from "./harvest-lens";
import { kshetraSannidhi } from "./kshetra-sannidhi";
import { spacego } from "./spacego";
import type { Project } from "./types";

export type * from "./types";

/** The projects in the order they appear on the site. */
export const projects: Project[] = [buddy2trade, harvestLens, spacego, kshetraSannidhi];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
