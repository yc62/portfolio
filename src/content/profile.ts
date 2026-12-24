export const profile = {
  name: "Yong Hwan Cho",
  /** The name as it breaks across lines in the hero. */
  nameLines: ["Yong Hwan", "Cho"],
  role: "Computer science senior focused on systems engineering, IT operations and infrastructure.",
  school: "Calvin University, graduating May 2027",
  invitation: "Hiring for systems, IT operations or technical coordination? Write to me.",
  /** Shown publicly at the owner's request. */
  email: "choyohan2002@gmail.com",
  links: {
    github: "https://github.com/yc62",
    linkedin: "https://www.linkedin.com/in/yong-hwan-cho/",
  },
} as const;

/** Only sections that exist on the page belong here. */
export const navItems = [
  { label: "Home", href: "#main" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;
