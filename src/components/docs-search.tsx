import { Autocomplete } from "@base-ui/react/autocomplete";
import { SearchIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { searchDocs, searchTerms } from "@/lib/docs-search";

type SearchResult = ReturnType<typeof searchDocs>[number];

function highlightMatches(text: string, terms: string[]) {
  if (!terms.length) return text;

  const alternatives = [...terms].sort((left, right) => right.length - left.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${alternatives.join("|")})`, "gi"));

  return parts.map((part, index) => index % 2 === 0 ? part : (
    <mark key={index} className="rounded-sm bg-accent-green/25 font-semibold text-[#d3ffdd]">{part}</mark>
  ));
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const terms = searchTerms(query);
  const results = searchDocs(terms);

  return (
    <div role="search" className="relative order-last col-span-2 min-w-0 sm:order-none sm:col-span-1">
      <Autocomplete.Root
        items={results}
        mode="none"
        autoHighlight
        openOnInputClick
        open={isOpen && query.trim() !== ""}
        onOpenChange={setIsOpen}
        value={query}
        onValueChange={setQuery}
        itemToStringValue={(result) => result.heading}
      >
        <SearchIcon aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-white/60" />
        <Autocomplete.Input
          aria-label="Search documentation"
          placeholder="Search docs…"
          className="h-10 w-full rounded-md border border-white/15 bg-white/5 ps-9 pe-3 font-['Geist_Variable',sans-serif] text-base text-white placeholder:text-white/60 focus-visible:border-accent-green focus-visible:outline-none sm:text-sm"
        />
        <Autocomplete.Portal>
          <Autocomplete.Positioner align="end" sideOffset={6} className="z-50">
            <Autocomplete.Popup className="max-h-[min(26rem,var(--available-height))] w-(--anchor-width) overflow-y-auto overscroll-contain rounded-lg border border-white/15 bg-[#241b3e] p-1 font-['Geist_Variable',sans-serif] text-white shadow-xl sm:w-[min(32rem,calc(100vw-2rem))]">
              <Autocomplete.Empty>
                <p className="px-3 py-2 text-sm text-white/75">No results found.</p>
              </Autocomplete.Empty>
              <Autocomplete.List aria-label="Search results" className="divide-y divide-white/10">
                {(result: SearchResult) => (
                  <Autocomplete.Item
                    key={result.href}
                    value={result}
                    render={<Link to={result.href} onClick={() => setQuery("")} />}
                    className="block rounded-md border-s-2 border-transparent px-3 py-2.5 outline-none data-highlighted:border-accent-green data-highlighted:bg-white/10"
                  >
                    {result.page !== result.heading && (
                      <span className="block text-xs text-white/65">{highlightMatches(result.page, terms)}</span>
                    )}
                    <span className="block text-sm font-semibold">{highlightMatches(result.heading, terms)}</span>
                    {result.excerpt && (
                      <span className="mt-1 line-clamp-3 text-xs leading-relaxed text-white/80">{highlightMatches(result.excerpt, terms)}</span>
                    )}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    </div>
  );
}
