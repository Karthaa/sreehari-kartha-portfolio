import type { CSSProperties } from "react";
import type { Project } from "@/content/projects";

/** A project's colours as CSS variables, for anything inside a `.tone` element. */
export const tone = ({ colors: c }: Project) => ({ "--bg": c.bg, "--fg": c.fg, "--pop": c.pop }) as CSSProperties;
