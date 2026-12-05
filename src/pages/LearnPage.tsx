import InfoCard, { cardTextClassName, cardTitleClassName } from "../components/InfoCard";
import PageLayout from "../components/PageLayout";
import { assetUrl } from "../utils";

// The four smaller articles – edit or add articles here
const articles = [
  { image: "collagenimage.jpg", imageAlt: "Collagen drink", meta: "Ingredients · 4 min read", title: "What does collagen actually do?", text: "A friendly guide to the protein behind healthy skin, hair and joints." },
  { image: "ltheanineimage.jpg", imageAlt: "Matcha drink", meta: "Focus · 3 min read", title: "Calm energy with L-Theanine", text: "Why matcha keeps you alert without the jitters, explained simply." },
  { image: "biotinimage.jpg", imageAlt: "Biotin drink", meta: "Beauty · 5 min read", title: "Biotin and your daily glow", text: "How B-vitamins support your body, and how much you really need." },
  { image: "morningritualimage.jpg", imageAlt: "A cozy morning coffee", meta: "Lifestyle · 4 min read", title: "Building a better morning ritual", text: "Five easy habits to start your day feeling good, coffee included." },
];

const metaClassName = "mb-[0.4rem] block text-[0.75rem] text-pink";
const readMoreClassName = "mt-[0.8rem] text-[0.85rem] text-brown-dark underline hover:text-pink";

type LearnPageProps = {
  showToast: (message: string) => void;
};

export default function LearnPage({ showToast }: LearnPageProps) {
  const readMore = () => showToast("Full article coming soon");

  return (
    <PageLayout title="Learn" intro="Short reads about the ingredients in your cup and how small choices add up.">
      {/* Featured (newest) article: wide card */}
      <InfoCard className="mb-8 grid grid-cols-[1.2fr_1fr] items-center gap-8 max-md:grid-cols-1 max-md:gap-4">
        <img src={assetUrl("coffeeiceimage.jpg")} alt="A glass of iced coffee" className="aspect-[16/10] h-full w-full rounded-[10px] object-cover" />
        <div>
          <span className={metaClassName}>
            <span className="mr-[0.3em] inline-block rounded-[10px] bg-pink px-[0.6em] py-[0.1em] font-bold text-white italic">New</span>{" "}
            Lifestyle · 4 min read
          </span>
          <h2 className="mb-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.1]">5 surprising benefits of iced coffee</h2>
          <p className={cardTextClassName}>
            Iced coffee isn’t just a summer treat. Cold brewing makes it smoother and less acidic, so it’s gentler on your
            stomach and teeth. It keeps you hydrated when you add extra ice or milk, gives you the same focus boost as a hot
            cup, and is easy to make lighter with less sugar. Here’s how to make the most of every glass.
          </p>
          <button className={readMoreClassName} onClick={readMore}>Read more →</button>
        </div>
      </InfoCard>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(224px,1fr))] gap-8">
        {articles.map((article) => (
          <InfoCard key={article.title}>
            <img src={assetUrl(article.image)} alt={article.imageAlt} className="mb-4 aspect-[16/10] w-full rounded-[10px] object-cover" />
            <span className={metaClassName}>{article.meta}</span>
            <h2 className={cardTitleClassName}>{article.title}</h2>
            <p className={cardTextClassName}>{article.text}</p>
            <button className={readMoreClassName} onClick={readMore}>Read more →</button>
          </InfoCard>
        ))}
      </div>
    </PageLayout>
  );
}
