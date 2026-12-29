import { navItems, profile } from "@/content/profile";

/** Fixed, not sticky: browsers scroll the page when focus reaches a link in a sticky bar. */
export function Header() {
  return (
    <header className="gutter fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-rule bg-paper">
      <a href="#main" className="heading hidden min-h-11 items-center text-xl sm:inline-flex">
        {profile.name}
      </a>
      <nav aria-label="Main" className="max-sm:grow">
        <ul className="flex justify-between sm:gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex min-h-11 min-w-11 items-center decoration-signal decoration-2 underline-offset-8 hover:underline sm:justify-center"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
