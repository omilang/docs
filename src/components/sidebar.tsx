import { ChevronDown } from "lucide-react";
import { matchPath, NavLink, useLocation } from "react-router";
import { docs } from "@/config/docs";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export default function Sidebar() {
  const { pathname } = useLocation();
  const currentTitle = docs.find(({ path }) => matchPath(path, pathname))?.title ?? "Documentation";

  return (
    <nav aria-label="Documentation">
      <div className="md:hidden">
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            aria-label={`Documentation — ${currentTitle}`}
            render={
              <Button
                variant="ghost"
                className="group min-h-11 w-full justify-between border-white/15 bg-black/20 px-3 text-white hover:bg-black/30 hover:text-white aria-expanded:bg-black/30 aria-expanded:text-white focus-visible:ring-accent-green/60"
              />
            }
          >
            {currentTitle}
            <ChevronDown aria-hidden="true" className="group-aria-expanded:rotate-180 motion-safe:transition-transform motion-safe:duration-200" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="border-white/15 bg-[#241b3e] text-white md:hidden">
            {docs.map(({ title, path }) => (
              <DropdownMenuLinkItem
                key={path}
                render={<NavLink to={path} end />}
                className="min-h-10 border-s-2 border-transparent text-white/75 data-highlighted:bg-white/10 data-highlighted:text-white aria-[current=page]:border-accent-green aria-[current=page]:bg-accent-green/10 aria-[current=page]:font-semibold aria-[current=page]:text-accent-green"
              >
                {title}
              </DropdownMenuLinkItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <h2 className="mb-2 hidden px-3 text-sm font-semibold text-white md:block">
        Documentation
      </h2>
      <ul className="hidden gap-1 md:grid">
        {docs.map(({ title, path }) => (
          <li key={path}>
            <NavLink
              to={path}
              end
              className="flex min-h-9 items-center rounded-md border-s-2 border-transparent px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-accent-green aria-[current=page]:border-accent-green aria-[current=page]:bg-accent-green/10 aria-[current=page]:font-semibold aria-[current=page]:text-accent-green"
            >
              {title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
