import { assetUrl } from "../utils";

// The big landing photo with the "Glowie world" title.
// The photo layers are styled in index.css (.hero), because they use
// blur, masks and pseudo-elements that are easier to read as plain CSS.
export default function Hero() {
  return (
    <div className="hero">
      <img src={assetUrl("landingbg.png")} alt="" className="hero-photo" />

      <div className="relative z-1 text-center text-white">
        <h1 className="relative font-display text-[clamp(3.8rem,8vw,8rem)] leading-[0.85] font-light tracking-[-0.02em] max-sm:text-[3.2rem]">
          <span className="sparkle sparkle-big" aria-hidden="true">✧</span>
          <span className="sparkle sparkle-small" aria-hidden="true">✧</span>
          <span className="sparkle sparkle-left" aria-hidden="true">✧</span>
          <span className="sparkle sparkle-right" aria-hidden="true">✧</span>
          <span className="block">Glowie</span>
          <span className="block">world</span>
        </h1>

        <p className="mt-[1.2rem] mb-[1.1rem] text-[clamp(1.05rem,1.9vw,1.75rem)] max-sm:my-[0.8rem] max-sm:text-[0.95rem]">
          Making healthy choices easier
        </p>

        <a
          href="#learn"
          className="btn rounded-lg bg-white px-[1.8em] py-[0.4em] text-[0.85rem] text-text-light shadow-[0_2px_6px_rgba(0,0,0,0.15)] hover:bg-[#f2f2f2]"
        >
          Learn more
        </a>
      </div>
    </div>
  );
}
