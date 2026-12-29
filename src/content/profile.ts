export const profile = {
  name: "Yong Hwan Cho",
  givenName: "Yong Hwan",
  familyName: "Cho",
  role: "Computer science senior focused on systems engineering, IT operations and infrastructure",
  facts: [
    { term: "School", detail: "Calvin University, graduating May 2027" },
    { term: "Now", detail: "Helpdesk technician, Calvin Information Technology" },
    { term: "Looking for", detail: "Full-time work in systems engineering, IT operations or technical coordination" },
    { term: "Where", detail: "Open to relocating to any major U.S. tech hub" },
  ],
  invitation: "Hiring for systems, IT operations or technical coordination? Write to me.",
  /** Shown publicly at the owner's request. */
  email: "choyohan2002@gmail.com",
  links: {
    github: "https://github.com/yc62",
    linkedin: "https://www.linkedin.com/in/yong-hwan-cho/",
  },
} as const;

export const drawing = {
  label: "A laptop drawn in separate layers: display, keyboard, board and battery, and base. The disk, in orange, is pulled out to the side.",
  caption: "Imaging a laptop erases the disk and puts a clean system on it. The rest of the machine stays as it was.",
} as const;

/** Only sections that exist on the page belong here. */
export const navItems = [
  { label: "Home", href: "#main" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
