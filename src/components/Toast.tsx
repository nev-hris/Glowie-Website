type ToastProps = {
  message: string;
  isVisible: boolean;
};

// Small pop-up message at the bottom of the screen ("Added to cart", etc.)
export default function Toast({ message, isVisible }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 z-200 -translate-x-1/2 rounded-[30px] bg-text px-[1.3em] py-[0.7em] text-[0.9rem] whitespace-nowrap text-white transition-[translate,opacity,visibility] duration-300 ${isVisible ? "visible translate-y-0 opacity-100" : "invisible translate-y-[150%] opacity-0"}`}
    >
      {message}
    </div>
  );
}
