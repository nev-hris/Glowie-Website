import type { ReactNode } from "react";

type OrderButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  // Padding + text size. Change it to make a bigger or smaller button.
  sizeClassName?: string;
};

// The small brown button used for "Order Now", "Copy code", "Save changes"…
export default function OrderButton({
  children,
  onClick,
  type = "button",
  sizeClassName = "px-[0.55em] py-[0.2em] text-[0.95rem]",
}: OrderButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn rounded-[4px] bg-brown text-white hover:bg-brown-dark ${sizeClassName}`}
    >
      {children}
    </button>
  );
}
