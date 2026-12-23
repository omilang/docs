import { Link } from "react-router";
import { images } from "@/config/images";
import { links } from "@/config/links";
import { pages } from "@/config/pages";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="flex min-h-14 items-center justify-between gap-3 rounded-lg bg-black/40 px-4 sm:px-5"
    >
      <Link
        to={pages.ROOT}
        className="flex items-center gap-3 rounded-sm text-base text-white focus-visible:outline-2 focus-visible:outline-accent-green"
      >
        <img src={images.ICON} alt="Omi" className="size-8" />
        <span>Docs</span>
      </Link>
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
