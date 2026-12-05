import type { ReactNode } from "react";

type PageLayoutProps = {
  title: string;
  intro?: string;
  children: ReactNode;
};

// Shared layout for the inner pages (Shop, Offers, Learn, About, Profile):
// a "Back to home" button, a big centered title, and the page content.
export default function PageLayout({ title, intro, children }: PageLayoutProps) {
  return (
    <div className="mx-auto max-w-[1100px] px-5 pt-6 pb-16 max-sm:pt-4">
      {/* "Back to home" button. "group" lets the arrow move when the whole button is hovered */}
      <a
        href="#home"
        className="group mb-[1.2rem] inline-flex items-center gap-[0.5em] rounded-[30px] border-[1.5px] border-cream-border bg-cream py-[0.55em] pr-[1.2em] pl-[1em] text-[0.95rem] text-brown-dark transition-[background-color,color,box-shadow] duration-200 hover:border-brown hover:bg-brown hover:text-white hover:shadow-[0_4px_14px_rgba(111,93,83,0.3)]"
      >
        <span className="text-[1.1em] transition-[translate] duration-200 group-hover:-translate-x-1">←</span> Back to home
      </a>

      <header className="mx-auto mb-10 max-w-[620px] text-center max-sm:mb-6">
        <h1 className="font-display text-[clamp(2.6rem,6vw,4rem)] leading-none text-brown-dark">{title}</h1>
        {intro && <p className="mt-[0.8rem] text-text-light">{intro}</p>}
      </header>

      {children}
    </div>
  );
}
