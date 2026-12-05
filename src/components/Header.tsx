import { useRef, useState } from "react";
import type { PageName } from "../hooks/useCurrentPage";

// The links in the middle of the nav bar
const navLinks: { page: PageName; label: string }[] = [
  { page: "shop", label: "Shop" },
  { page: "offers", label: "Offers" },
  { page: "learn", label: "Learn" },
  { page: "about", label: "About us" },
];

type HeaderProps = {
  currentPage: PageName;
  cartCount: number;
  cartBumpCount: number; // goes up by 1 each time a drink is added (restarts the "pop")
  searchText: string;
  onSearchChange: (text: string) => void;
  onOpenCart: () => void;
  onGetApp: () => void;
};

export default function Header({
  currentPage,
  cartCount,
  cartBumpCount,
  searchText,
  onSearchChange,
  onOpenCart,
  onGetApp,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // mobile hamburger menu
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);

  function toggleSearch() {
    const willOpen = !isSearchOpen;
    setIsSearchOpen(willOpen);
    if (willOpen) searchInput.current?.focus();
  }

  const isProfilePage = currentPage === "profile";

  return (
    <header className="sticky top-0 z-50 bg-nav">
      <nav
        className="mx-auto flex min-h-[64px] max-w-[1600px] items-center gap-8 px-[3.5%] py-[0.6rem] max-md:gap-4 max-md:px-[4%]"
        aria-label="Main navigation"
      >
        {/* Hamburger button: only visible on tablet/mobile. The 3 lines turn into an "X" when open */}
        <button
          className="hidden flex-col gap-[5px] p-1 max-md:flex"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className={`h-0.5 w-6 rounded-[2px] bg-white transition-[translate,rotate,opacity] duration-250 ${isMenuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded-[2px] bg-white transition-[translate,rotate,opacity] duration-250 ${isMenuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded-[2px] bg-white transition-[translate,rotate,opacity] duration-250 ${isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>

        <a
          href="#"
          className="btn whitespace-nowrap rounded-md border-2 border-white bg-pink px-[0.9em] py-[0.3em] text-[clamp(0.9rem,1.2vw,1.15rem)] text-white hover:[transform:translateY(-1px)] hover:bg-pink-hover hover:shadow-[0_4px_14px_rgba(244,163,165,0.55)] max-sm:text-[0.9rem]"
          onClick={(event) => {
            event.preventDefault();
            onGetApp();
          }}
        >
          Get the App
        </a>

        {/* Desktop: a row of links. Tablet/mobile: a drop-down under the bar */}
        <ul
          className={`flex flex-1 justify-around max-md:absolute max-md:top-full max-md:right-0 max-md:left-0 max-md:flex-col max-md:items-center max-md:gap-[1.2rem] max-md:border-t max-md:border-white/25 max-md:bg-nav max-md:py-[1.4rem] ${isMenuOpen ? "max-md:flex" : "max-md:hidden"}`}
        >
          {navLinks.map((link) => (
            <li key={link.page}>
              <a
                href={`#${link.page}`}
                className="nav-link"
                aria-current={currentPage === link.page ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-[clamp(1rem,2.2vw,1.8rem)] max-md:ml-auto">
          {/* PLACEHOLDER ICON: search */}
          <button
            className="relative grid place-items-center rounded-full p-1.5 text-white transition-[background-color,scale] duration-150 hover:scale-[1.08] hover:bg-white/18 active:scale-[0.92]"
            aria-label="Search"
            aria-expanded={isSearchOpen}
            onClick={toggleSearch}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[clamp(24px,2vw,30px)]">
              <circle cx="11" cy="11" r="7.5" />
              <path d="M16.5 16.5 21 21" />
            </svg>
          </button>

          {/* PLACEHOLDER ICON: cart */}
          <button
            className="relative grid place-items-center rounded-full p-1.5 text-white transition-[background-color,scale] duration-150 hover:scale-[1.08] hover:bg-white/18 active:scale-[0.92]"
            aria-label="Open cart"
            onClick={onOpenCart}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[clamp(24px,2vw,30px)] fill-white">
              <path d="M2 3h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h9.4a1.5 1.5 0 0 0 1.5-1.1L22 7H6" />
              <circle cx="9.5" cy="20" r="1.3" />
              <circle cx="17.5" cy="20" r="1.3" />
            </svg>

            {/* Counter: hidden until something is in the cart.
                "key" makes React re-create it on every add, which restarts the pop animation */}
            <span
              key={cartBumpCount}
              className={`absolute -top-1 -right-2 grid h-5 min-w-5 place-items-center rounded-[10px] bg-pink px-[5px] text-[0.75rem] text-white transition-[scale] duration-200 ${cartCount > 0 ? "scale-100" : "scale-0"} ${cartBumpCount > 0 ? "animate-bump" : ""}`}
            >
              {cartCount}
            </span>
          </button>

          {/* PLACEHOLDER IMAGE: profile picture.
              Replace the <svg> with: <img src={assetUrl("avatar.jpg")} alt="Your profile" className="size-full object-cover" /> */}
          <a
            href="#profile"
            aria-label="Your profile"
            className={`grid size-[clamp(32px,2.4vw,38px)] place-items-center overflow-hidden rounded-full border-2 border-white bg-avatar text-brown-dark transition-[scale,box-shadow] duration-150 hover:scale-[1.08] active:scale-[0.92] ${
              isProfilePage
                ? "shadow-[0_0_0_3px_var(--color-pink)] hover:shadow-[0_0_0_3px_var(--color-pink)]" // pink ring on the profile page
                : "hover:shadow-[0_0_0_4px_rgba(255,255,255,0.25)]"
            }`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[70%]">
              <circle cx="12" cy="9" r="4" />
              <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
            </svg>
          </a>
        </div>
      </nav>

      {/* Search bar: slides down when the search icon is clicked */}
      <div className={`overflow-hidden bg-nav transition-[max-height] duration-300 ${isSearchOpen ? "max-h-20" : "max-h-0"}`}>
        <input
          ref={searchInput}
          type="search"
          placeholder="Search drinks or benefits…"
          aria-label="Search drinks"
          className="mx-auto mb-4 block w-[min(600px,92%)] rounded-[30px] bg-white px-[1.1em] py-[0.7em] text-black outline-pink placeholder:text-[#757575]"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
    </header>
  );
}
