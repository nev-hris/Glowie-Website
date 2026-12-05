import { useEffect, useState } from "react";
import CartDrawer from "./components/CartDrawer";
import Header from "./components/Header";
import Toast from "./components/Toast";
import { findProduct } from "./data/products";
import { useCart } from "./hooks/useCart";
import { useCurrentPage } from "./hooks/useCurrentPage";
import { useToast } from "./hooks/useToast";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import LearnPage from "./pages/LearnPage";
import OffersPage from "./pages/OffersPage";
import ProfilePage from "./pages/ProfilePage";
import ShopPage from "./pages/ShopPage";

export default function App() {
  const currentPage = useCurrentPage();
  const cart = useCart();
  const toast = useToast();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartBumpCount, setCartBumpCount] = useState(0);
  const [searchText, setSearchText] = useState("");

  // ----- Cart -----
  function orderProduct(productId: string) {
    cart.addToCart(productId);
    setCartBumpCount((count) => count + 1);
    toast.showToast(`${findProduct(productId)?.name} added to cart`);
  }

  function checkout() {
    if (cart.totalItems === 0) {
      toast.showToast("Your cart is empty");
      return;
    }
    // Demo only: empty the cart and show a thank-you message
    cart.clearCart();
    setIsCartOpen(false);
    toast.showToast("Thank you! Your order has been placed ☕");
  }

  // ----- Search: typing opens the Shop page and filters the drinks -----
  function changeSearch(text: string) {
    if (window.location.hash !== "#shop") window.location.hash = "shop";
    setSearchText(text);
  }

  // Stop the page scrolling behind the open cart
  useEffect(() => {
    document.body.classList.toggle("no-scroll", isCartOpen);
  }, [isCartOpen]);

  // Escape key closes the cart
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsCartOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  // Image protection: stops visitors dragging images off the page or
  // right-clicking / long-pressing them to "Save image as…".
  // (Anyone using developer tools can still get them – that's expected.)
  useEffect(() => {
    function blockOnImages(event: Event) {
      if (event.target instanceof HTMLImageElement) event.preventDefault();
    }
    document.addEventListener("contextmenu", blockOnImages);
    document.addEventListener("dragstart", blockOnImages);
    return () => {
      document.removeEventListener("contextmenu", blockOnImages);
      document.removeEventListener("dragstart", blockOnImages);
    };
  }, []);

  return (
    <>
      <Header
        currentPage={currentPage}
        cartCount={cart.totalItems}
        cartBumpCount={cartBumpCount}
        searchText={searchText}
        onSearchChange={changeSearch}
        onOpenCart={() => setIsCartOpen(true)}
        onGetApp={() => toast.showToast("The Glowie app is coming soon!")}
      />

      {/* All pages stay on the page; only the current one is shown.
          (Keeping them means things like the carousel position and the
          details you saved on the profile page are kept when you switch.) */}
      <main>
        <section hidden={currentPage !== "home"}>
          <HomePage isVisible={currentPage === "home"} onOrder={orderProduct} />
        </section>
        <section hidden={currentPage !== "shop"}>
          <ShopPage searchText={searchText} onOrder={orderProduct} />
        </section>
        <section hidden={currentPage !== "offers"}>
          <OffersPage showToast={toast.showToast} />
        </section>
        <section hidden={currentPage !== "learn"}>
          <LearnPage showToast={toast.showToast} />
        </section>
        <section hidden={currentPage !== "about"}>
          <AboutPage />
        </section>
        <section hidden={currentPage !== "profile"}>
          <ProfilePage showToast={toast.showToast} />
        </section>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        items={cart.items}
        totalPrice={cart.totalPrice}
        onClose={() => setIsCartOpen(false)}
        onChangeQuantity={cart.changeQuantity}
        onRemove={cart.removeFromCart}
        onCheckout={checkout}
      />

      <Toast message={toast.message} isVisible={toast.isVisible} />
    </>
  );
}
