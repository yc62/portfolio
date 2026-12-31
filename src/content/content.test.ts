import { describe, expect, it } from "vitest";
import { about, experience, tools } from "./about";
import { navItems, profile } from "./profile";
import { imaging, imagingFilm, moreProjects, softwareProjects } from "./projects";

const projects = [imaging, ...softwareProjects];

describe("content", () => {
  it("gives every case study its own address, apart from the page's sections", () => {
    const addresses = [...navItems.map((item) => item.href.slice(1)), ...projects.map((project) => project.slug)];
    expect(new Set(addresses).size).toBe(addresses.length);
  });

  it("leaves the closing period off one-line descriptions", () => {
    const lines = [profile.role, ...projects.map((p) => p.summary), ...moreProjects.map((p) => p.summary)];
    expect(lines.filter((line) => line.endsWith("."))).toEqual([]);
  });

  it("describes every picture and says what it shows", () => {
    for (const project of softwareProjects) {
      expect(project.shotNote).not.toBe("");
      for (const shot of project.shots) expect(shot.alt.length).toBeGreaterThan(20);
    }
  });

  it("never publishes a phone number", () => {
    const everything = JSON.stringify([about, experience, tools, imagingFilm, profile, projects, moreProjects]);
    expect(everything).not.toMatch(/\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}/);
  });
});
