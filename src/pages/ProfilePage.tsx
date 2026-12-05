import { useState, type FormEvent } from "react";
import InfoCard, { cardTextClassName, cardTitleClassName } from "../components/InfoCard";
import OrderButton from "../components/OrderButton";
import PageLayout from "../components/PageLayout";

const recentOrders = [
  { label: "#1042 · Matcha Mint ×2", status: "Delivered" },
  { label: "#1031 · Beetroot Latte ×1", status: "Delivered" },
  { label: "#1027 · Salted Caramel ×3", status: "Delivered" },
];

const inputClassName =
  "mt-[0.3rem] block w-full rounded-md border-[1.5px] border-border bg-white px-[0.8em] py-[0.6em] text-text outline-pink";

type ProfilePageProps = {
  showToast: (message: string) => void;
};

export default function ProfilePage({ showToast }: ProfilePageProps) {
  // The name and email shown on the left card (demo – nothing is really saved)
  const [name, setName] = useState("Jane Doe");
  const [email, setEmail] = useState("jane.doe@example.com");

  function saveDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the page from reloading
    const form = new FormData(event.currentTarget);
    setName(String(form.get("name")));
    setEmail(String(form.get("email")));
    showToast("Your details have been saved");
  }

  return (
    <PageLayout title="My account">
      <div className="grid grid-cols-[280px_1fr] items-start gap-8 max-md:grid-cols-1">
        {/* Left: user summary */}
        <InfoCard className="text-center">
          {/* PLACEHOLDER IMAGE: profile picture */}
          <div className="mx-auto mb-4 grid size-24 place-items-center rounded-full bg-avatar text-brown-dark">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[60%]">
              <circle cx="12" cy="9" r="4" />
              <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
            </svg>
          </div>
          <h2 className={cardTitleClassName}>{name}</h2>
          <p className={cardTextClassName}>{email}</p>
          <p className="mt-[0.8rem] mb-[1.2rem] text-[0.9rem] text-pink">✧ 240 Glow points</p>
          <button
            className="btn rounded-md border-[1.5px] border-brown px-[1.4em] py-[0.35em] text-brown-dark hover:bg-cream"
            onClick={() => showToast("You’ve been logged out (demo)")}
          >
            Log out
          </button>
        </InfoCard>

        {/* Right: orders and settings */}
        <div className="grid gap-8">
          <InfoCard>
            <h2 className={cardTitleClassName}>Recent orders</h2>
            <ul>
              {recentOrders.map((order) => (
                <li key={order.label} className="flex justify-between gap-4 border-b border-border py-3 text-[0.9rem] last:border-b-0">
                  <span>{order.label}</span>
                  <span className="whitespace-nowrap text-success">{order.status}</span>
                </li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard>
            <form onSubmit={saveDetails}>
              <h2 className={cardTitleClassName}>Account details</h2>
              <label className="mb-4 block text-[0.85rem] text-text-light">
                Full name
                <input type="text" name="name" defaultValue="Jane Doe" required className={inputClassName} />
              </label>
              <label className="mb-4 block text-[0.85rem] text-text-light">
                Email
                <input type="email" name="email" defaultValue="jane.doe@example.com" required className={inputClassName} />
              </label>
              <OrderButton type="submit" sizeClassName="px-[1.2em] py-[0.5em] text-[0.95rem]">
                Save changes
              </OrderButton>
            </form>
          </InfoCard>
        </div>
      </div>
    </PageLayout>
  );
}
