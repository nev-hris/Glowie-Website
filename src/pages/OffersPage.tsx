import InfoCard, { cardTextClassName, cardTitleClassName } from "../components/InfoCard";
import OrderButton from "../components/OrderButton";
import PageLayout from "../components/PageLayout";
import { assetUrl } from "../utils";

// The three offer cards – edit or add offers here
const offers = [
  { tag: "-20%", title: "Starter Bundle", text: "Try all four signature flavours in one box. Perfect for finding your new favourite.", code: "GLOWSTART" },
  { tag: "-15%", title: "Subscribe & Save", text: "Get your capsules every month and save on every delivery. Pause or cancel anytime.", code: "GLOWMONTHLY" },
  { tag: "5 + 1", title: "Buy 5, Get 1 Free", text: "Stock up on the drinks you love. The sixth capsule box is on us.", code: "SIXTHGLOW" },
];

const tagClassName = "rounded-[20px] bg-pink px-[0.9em] py-[0.3em] text-[0.9rem] font-bold text-white italic";

type OffersPageProps = {
  showToast: (message: string) => void;
};

export default function OffersPage({ showToast }: OffersPageProps) {
  function copyCode(code: string) {
    // Copying can fail when the page isn't on https, so we still show the message
    navigator.clipboard?.writeText(code).catch(() => {});
    showToast(`Code ${code} copied!`);
  }

  return (
    <PageLayout title="Offers" intro="Little treats for glowing habits. Use a code at checkout or grab a bundle while it lasts.">
      {/* Featured banner with the 3D capsule render */}
      <div className="mb-14 grid grid-cols-[1.1fr_1fr] items-center gap-10 rounded-xl bg-cream p-6 max-md:grid-cols-1">
        <img src={assetUrl("capsule3d.jpg")} alt="Glowie World capsules" className="aspect-[4/3] w-full rounded-[10px] object-cover" />
        <div>
          <span className={`inline-block ${tagClassName}`}>Limited edition</span>
          <h2 className="my-[0.6rem] font-display text-[clamp(2rem,4vw,2.8rem)] leading-[1.1] text-brown-dark">The Glowie Collection</h2>
          <p className="mb-[1.4rem] text-text-light">
            All six flavours in one beautiful box. The easiest way to find your favourite, or to gift a little glow to someone you love.
          </p>
          <a href="#shop" className="btn rounded-[4px] bg-brown px-[1.4em] py-[0.6em] text-[1rem] text-white hover:bg-brown-dark">
            Shop the collection
          </a>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
        {offers.map((offer) => (
          <InfoCard key={offer.code} padding="px-[1.4rem] pt-[2.6rem] pb-[1.4rem]" className="relative flex flex-col">
            <span className={`absolute -top-[14px] left-[1.4rem] ${tagClassName}`}>{offer.tag}</span>
            <h2 className={cardTitleClassName}>{offer.title}</h2>
            <p className={cardTextClassName}>{offer.text}</p>

            {/* mt-auto pushes the code row to the bottom so all cards line up */}
            <div className="mt-auto flex items-center justify-between gap-2 pt-[1.2rem]">
              <code className="rounded-[4px] border-[1.5px] border-dashed border-cream-border bg-cream px-[0.7em] py-[0.3em] font-sans text-[0.85rem] tracking-[0.05em]">
                {offer.code}
              </code>
              <OrderButton onClick={() => copyCode(offer.code)}>Copy code</OrderButton>
            </div>
          </InfoCard>
        ))}
      </div>
    </PageLayout>
  );
}
