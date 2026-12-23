export const profile = {
  name: "Yong Hwan Cho",
  /** The name as it breaks across lines in the hero. */
  nameLines: ["Yong Hwan", "Cho"],
  role: "Computer science student building software and the systems it runs on.",
  school: "Calvin University, class of 2027",
  invitation: "Hiring, or curious how something here was built? Write to me.",
  /** Shown publicly at the owner's request. */
  email: "choyohan2002@gmail.com",
  links: {
    github: "https://github.com/yc62",
    linkedin: "https://www.linkedin.com/in/yong-hwan-cho/",
  },
} as const;

/** Only sections that exist on the page belong here. */
export const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
