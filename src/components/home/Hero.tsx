import { getImageProps } from "next/image";
import { HeroPicker } from "@/components/home/HeroPicker";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { getAllProducts } from "@/data/products";

const HERO_ALT =
  "The six Olympex Skincare packs lined up on a polished black floor: Clarity serum, Daily Veil SPF 50, Pure Balance cleanser, the Barrier Repair and Overnight Recovery jars, and Cloudburst serum.";

/**
 * The opening: words on the left, the whole range on black to the right. The
 * photograph fades to the section's own black on every side, so it can be sized
 * by height and never cuts a pack off, however wide the screen.
 */
export function Hero() {
  const common = { alt: HERO_ALT, sizes: "(min-width: 1280px) 1400px, 100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    quality: 90,
    width: 2400,
    height: 1340,
    src: "/images/brand/home-hero-desktop.webp",
  });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({
    ...common,
    quality: 90,
    width: 1200,
    height: 1136,
    src: "/images/brand/home-hero-mobile.webp",
    loading: "eager",
    fetchPriority: "high",
  });

  const picks = getAllProducts().map(({ slug, name, price, size, image }) => ({
    slug,
    name,
    price,
    size,
    image: image.src,
  }));

  const [first, ...rest] = siteConfig.tagline.split(/(?<=\.)\s+/);

  return (
    <section
      aria-labelledby="hero-heading"
      className="panel on-dark bg-onyx relative isolate flex flex-col overflow-clip text-white xl:min-h-[clamp(38rem,calc(100svh-7rem),46rem)] xl:justify-center"
    >
      <picture className="order-2 block xl:absolute xl:inset-y-0 xl:right-[max(-2rem,calc((100vw-109rem)/2))] xl:-z-10">
        <source media="(min-width: 1280px)" srcSet={desktopSrcSet} sizes={common.sizes} />
        <source srcSet={mobileSrcSet} sizes={common.sizes} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img
          {...imgProps}
          className="mx-auto -my-[7%] aspect-[1200/1136] h-auto w-full max-w-[46rem] sm:-my-[4%] xl:m-0 xl:aspect-[2400/1340] xl:h-full xl:w-auto xl:max-w-none"
          style={{ color: "transparent" }}
        />
      </picture>

      <div className="wrap rise relative z-10 order-1 pt-12 sm:pt-16 xl:pt-10">
        <div className="xl:max-w-[36rem]">
          <h1 id="hero-heading" className="mega">
            {first}
            {rest.length > 0 && <span className="metal block">{rest.join(" ")}</span>}
          </h1>
          <p className="mt-5 max-w-[27rem] leading-relaxed text-white/70 sm:text-lg">{siteConfig.supportingLine}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <ButtonLink href="/shop" variant="light">
              Shop skincare
            </ButtonLink>
            <ButtonLink href="/#routine" variant="outline-light">
              See the routines
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Under the photograph on small screens, under the words on wide ones. */}
      <div className="wrap relative z-10 order-3 pb-8 xl:order-1 xl:mt-10 xl:pb-10">
        <HeroPicker picks={picks} />
      </div>
    </section>
  );
}
