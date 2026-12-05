import { useRef, useState } from "react";

// The small pop-up message at the bottom of the screen ("Added to cart" etc.)
export function useToast() {
  const [message, setMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);

  // Shows a message for 2 seconds
  function showToast(newMessage: string) {
    setMessage(newMessage);
    setIsVisible(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setIsVisible(false), 2000);
  }

  return { message, isVisible, showToast };
}
