import { NavLink } from "react-router";
import { docs } from "@/config/docs";

export default function Sidebar() {
  return (
    <nav>
      <h2 className="mb-2 px-3 text-sm font-semibold text-white">
        Documentation
      </h2>
      <ul className="grid gap-1 min-[360px]:grid-cols-2 md:grid-cols-1">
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
