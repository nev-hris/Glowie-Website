import type { Product } from "../data/products";
import { assetUrl, formatPrice } from "../utils";
import OrderButton from "./OrderButton";

type ProductCardProps = {
  product: Product;
  onOrder: (productId: string) => void;
};

// One drink card. Used in the home carousel and on the Shop page.
// "max-sm:" classes make the card more compact on phones.
export default function ProductCard({ product, onOrder }: ProductCardProps) {
  return (
    <article className="shrink-0 grow-0 basis-[224px] snap-start rounded-xl border-[1.5px] border-border bg-white px-[14px] pt-[14px] pb-4 transition-[box-shadow,translate] duration-200 hover:-translate-y-[3px] hover:shadow-card max-sm:basis-[58vw] max-sm:snap-always max-sm:p-[10px] max-sm:pb-3 max-sm:hover:translate-y-0">
      <div className="relative mb-[0.7rem] aspect-[192/150] max-sm:mb-2">
        {/* Benefit icon in the top-left corner (overlaps the image edge).
            The SVGs have empty space around the drawing, so they're zoomed in a little */}
        <span className="absolute -top-3 -left-3 z-3 grid size-[72px] place-items-center rounded-[10px] border-[1.5px] border-border bg-white max-sm:-top-2.5 max-sm:-left-2.5 max-sm:size-[46px] max-sm:rounded-lg">
          <img src={assetUrl(product.icon)} alt="" className="size-[60px] scale-130 object-contain max-sm:size-[38px]" />
        </span>

        <span className="absolute top-2 right-2 z-3 rounded-[10px] bg-[rgba(60,52,48,0.75)] px-2 py-px text-[0.65rem] text-white max-sm:top-1.5 max-sm:right-1.5 max-sm:px-1.5 max-sm:text-[0.6rem]">
          ★ {product.rating}
        </span>

        {/* The frame crops the zoomed-in capsule photo to a rounded box */}
        <div className="size-full overflow-hidden rounded-[10px]">
          <img src={assetUrl(product.image)} alt={`${product.name} capsule`} className="size-full scale-[1.35] object-cover" />
        </div>
      </div>

      <h3 className="text-[1.15rem] max-sm:text-[0.95rem]">{product.name}</h3>
      <p className="text-[0.8rem] text-text-light max-sm:text-[0.72rem]">{product.benefit}</p>

      {/* Phones: price on top, full-width button below */}
      <div className="mt-[0.15rem] flex items-end justify-between max-sm:mt-[0.3rem] max-sm:flex-col max-sm:items-stretch max-sm:gap-[0.4rem]">
        <span className="text-[0.95rem] max-sm:text-[0.9rem]">{formatPrice(product.price)}</span>
        <OrderButton
          onClick={() => onOrder(product.id)}
          sizeClassName="px-[0.55em] py-[0.2em] text-[0.95rem] max-sm:p-[0.4em] max-sm:text-center max-sm:text-[0.85rem]"
        >
          Order Now
        </OrderButton>
      </div>
    </article>
  );
}
