import type { ReactNode } from "react";

type InfoCardProps = {
  children: ReactNode;
  padding?: string;   // Tailwind padding classes (default: 1.4rem all around)
  className?: string; // any extra Tailwind classes for this card
};

// The white rounded box used on the Offers, Learn and Profile pages
export default function InfoCard({ children, padding = "p-[1.4rem]", className = "" }: InfoCardProps) {
  return <div className={`rounded-xl border-[1.5px] border-border bg-white ${padding} ${className}`}>{children}</div>;
}

// Shared text styles for headings and paragraphs inside an InfoCard
export const cardTitleClassName = "mb-2 text-[1.15rem]";
export const cardTextClassName = "text-[0.9rem] text-text-light";
