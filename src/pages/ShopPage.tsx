import OrderButton from "../components/OrderButton";
import PageLayout from "../components/PageLayout";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { assetUrl } from "../utils";

// The two "Recommended for you" picks at the top (icons from the app)
const recommendations = [
  {
    productId: "salted-caramel",
    icon: "hotcoffee.svg",
    tag: "Hot pick",
    title: "Salted Caramel, brewed hot",
    text: "Cozy, sweet and perfect for slow mornings.",
    background: "bg-[linear-gradient(135deg,#f8e6dc,#f3d6c7)]",
  },
  {
    productId: "matcha-mint",
    icon: "coldcoffee.svg",
    tag: "Iced pick",
    title: "Matcha Mint over ice",
    text: "Fresh, calm energy for warm afternoons.",
    background: "bg-[linear-gradient(135deg,#e3eef7,#d4e4f1)]",
  },
];

const sectionLabelClassName = "mb-4 text-[1.2rem] font-bold text-brown-dark italic";

type ShopPageProps = {
  searchText: string;
  onOrder: (productId: string) => void;
};

export default function ShopPage({ searchText, onOrder }: ShopPageProps) {
  // Only show drinks whose name or benefit contains the search text
  const search = searchText.trim().toLowerCase();
  const visibleProducts = products.filter((product) =>
    `${product.name} ${product.benefit}`.toLowerCase().includes(search),
  );

  return (
    <PageLayout
      title="Shop"
      intro="Every Glowie capsule pairs great taste with a little something extra for your body. Pick your favourites and we’ll deliver them to your door."
    >
      <h2 className={sectionLabelClassName}>Recommended for you</h2>
      <div className="mb-12 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
        {recommendations.map((pick) => (
          <article
            key={pick.productId}
            className={`flex items-center gap-[1.2rem] rounded-xl px-[1.4rem] py-[1.2rem] transition-[translate,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-card max-sm:p-4 ${pick.background}`}
          >
            <img src={assetUrl(pick.icon)} alt="" className="size-[110px] shrink-0 object-contain max-sm:size-20" />
            <div className="flex-1">
              <span className="text-[0.8rem] font-bold text-pink italic">{pick.tag}</span>
              <h3 className="mt-[0.1rem] mb-[0.2rem] text-[1.05rem]">{pick.title}</h3>
              <p className="text-[0.85rem] text-text-light">{pick.text}</p>
            </div>
            <OrderButton onClick={() => onOrder(pick.productId)}>Order Now</OrderButton>
          </article>
        ))}
      </div>

      <h2 className={sectionLabelClassName}>All drinks</h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(224px,1fr))] gap-8 max-sm:grid-cols-2 max-sm:gap-x-3 max-sm:gap-y-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onOrder={onOrder} />
        ))}
      </div>

      {visibleProducts.length === 0 && <p className="mt-4 text-center text-text-light">No drinks match your search.</p>}
    </PageLayout>
  );
}
