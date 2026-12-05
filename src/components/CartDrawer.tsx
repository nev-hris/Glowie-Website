import type { CartItem } from "../hooks/useCart";
import { formatPrice } from "../utils";

type CartDrawerProps = {
  isOpen: boolean;
  items: CartItem[];
  totalPrice: number;
  onClose: () => void;
  onChangeQuantity: (productId: string, change: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
};

// The cart that slides in from the right, with a dark overlay behind it
export default function CartDrawer({
  isOpen,
  items,
  totalPrice,
  onClose,
  onChangeQuantity,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  return (
    <>
      {/* Clicking the dark overlay closes the cart */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-90 bg-black/40 transition-[opacity,visibility] duration-300 ${isOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      />

      <aside
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 z-100 flex h-full w-[min(380px,100%)] flex-col bg-white transition-[translate] duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between bg-nav px-[1.4rem] py-[1.2rem] text-white">
          <h2 className="text-[1.3rem]">Your Cart</h2>
          <button className="text-[2rem] leading-none" aria-label="Close cart" onClick={onClose}>
            &times;
          </button>
        </div>

        {items.length === 0 && <p className="px-[1.4rem] py-8 text-text-light">Your cart is empty.</p>}

        <ul className="flex-1 overflow-y-auto px-[1.4rem]">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="grid grid-cols-[14px_1fr_auto] items-center gap-[0.8rem] border-b border-border py-4">
              {/* Small color dot matching the capsule */}
              <span className="size-[14px] rounded-full" style={{ background: product.color }} />

              <div>
                <p className="text-[0.95rem]">{product.name}</p>
                <p className="text-[0.8rem] text-text-light">{formatPrice(product.price)} each</p>
                <button className="text-[0.75rem] text-text-light underline" onClick={() => onRemove(product.id)}>
                  Remove
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="size-7 rounded-full bg-cream text-[1.1rem] leading-none text-brown-dark"
                  aria-label="Decrease quantity"
                  onClick={() => onChangeQuantity(product.id, -1)}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  className="size-7 rounded-full bg-cream text-[1.1rem] leading-none text-brown-dark"
                  aria-label="Increase quantity"
                  onClick={() => onChangeQuantity(product.id, 1)}
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t border-border px-[1.4rem] pt-[1.2rem] pb-[1.6rem]">
          <div className="mb-4 flex justify-between text-[1.1rem]">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <button className="btn w-full rounded-md bg-brown p-[0.8em] text-[1rem] text-white hover:bg-brown-dark" onClick={onCheckout}>
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
