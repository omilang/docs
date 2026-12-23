import { links } from "@/config/links";
import { pages } from "@/config/pages";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <div className="absolute inset-x-0 top-6 z-50 pointer-events-auto">
      <nav className="flex justify-between items-center p-4 bg-black/40 mx-3 rounded-lg px-8">
        <a href={pages.ROOT} className="flex items-center gap-3">
          <img src={"icon.png"} alt={"omi icon"} className="w-10 h-10" />
          <span className="text-2xl text-white">Docs</span>
        </a>
        <a href={links.GITHUB.URL}>
          <Button variant={"outline"}>
            GitHub
          </Button>
        </a>
      </nav>
    </div>
  )
}
