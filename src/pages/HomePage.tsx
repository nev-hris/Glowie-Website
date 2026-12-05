import Hero from "../components/Hero";
import ProductCarousel from "../components/ProductCarousel";

type HomePageProps = {
  isVisible: boolean;
  onOrder: (productId: string) => void;
};

export default function HomePage({ isVisible, onOrder }: HomePageProps) {
  return (
    <>
      <Hero />
      <ProductCarousel isVisible={isVisible} onOrder={onOrder} />
    </>
  );
}
