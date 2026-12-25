import { Link } from "react-router";
import { images } from "@/config/images";
import { links } from "@/config/links";
import { pages } from "@/config/pages";
import Search from "./docs-search";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="grid min-h-14 grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 rounded-lg bg-black/40 px-4 py-2 sm:grid-cols-[1fr_minmax(0,22rem)_auto] sm:px-5"
    >
      <Link
        to={pages.ROOT}
        className="flex w-fit items-center gap-3 rounded-sm text-base text-white focus-visible:outline-2 focus-visible:outline-accent-green"
      >
        <img src={images.ICON} alt="Omi" className="size-8" />
        <span>Docs</span>
      </Link>
      <Search />
      <Button
        variant="ghost"
        className="text-white hover:bg-white/10 hover:text-white"
        nativeButton={false}
        render={<a href={links.GITHUB.URL} role="link" />}
      >
        <img src={images.GITHUB} alt="" className="size-4 shrink-0" />
        GitHub
      </Button>
    </nav>
  )
}
