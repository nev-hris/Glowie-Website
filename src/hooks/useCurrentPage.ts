import { useEffect, useState } from "react";

// The pages the site has. A link like href="#shop" opens the "shop" page.
export const pageNames = ["home", "shop", "offers", "learn", "about", "profile"] as const;
export type PageName = (typeof pageNames)[number];

// Reads the page name from the end of the address (…/#shop → "shop").
// Unknown names (or no "#") fall back to the home page.
function readPageFromAddress(): PageName {
  const name = window.location.hash.replace("#", "");
  return pageNames.includes(name as PageName) ? (name as PageName) : "home";
}

// Using the address (#shop) instead of a router library keeps things simple,
// works on GitHub Pages, and makes the browser's Back button work.
export function useCurrentPage(): PageName {
  const [page, setPage] = useState<PageName>(readPageFromAddress);

  useEffect(() => {
    function handleAddressChange() {
      setPage(readPageFromAddress());
    }
    window.addEventListener("hashchange", handleAddressChange);
    return () => window.removeEventListener("hashchange", handleAddressChange);
  }, []);

  // Start every page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return page;
}
