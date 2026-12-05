import PageLayout from "../components/PageLayout";

const stats = [
  { value: "12k+", label: "Happy customers" },
  { value: "6", label: "Signature flavours" },
  { value: "100%", label: "Recyclable capsules" },
];

export default function AboutPage() {
  return (
    <PageLayout title="About us" intro="We believe a healthy choice should be as easy as making your morning coffee.">
      <div className="mx-auto max-w-[720px] text-center">
        <h2 className="mb-[0.8rem] font-display text-[2rem]">Our story</h2>
        <p className="mb-4 text-text-light">
          Glowie World started in a tiny kitchen with one simple question: why can’t the drinks we love also be good for us?
          After months of tasting, testing and far too many coffees, we created capsules that blend great flavour with
          functional ingredients like collagen, biotin and L-Theanine.
        </p>
        <p className="mb-4 text-text-light">
          Today we’re a small team of coffee lovers, nutrition nerds and designers, still tasting every new flavour before it
          reaches your cup.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap justify-around gap-6 rounded-xl bg-cream px-4 py-8 text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong className="block font-display text-[2.6rem] font-normal text-brown-dark">{stat.value}</strong>
            <span className="text-[0.85rem] text-text-light">{stat.label}</span>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
