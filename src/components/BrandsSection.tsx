import { CircularGallery, type GalleryItem } from './ui/circular-gallery';
import { CLIENT_BRANDS } from '../data/klidoData';

const BRAND_GALLERY_ITEMS: GalleryItem[] = CLIENT_BRANDS.map((brand) => ({
  id: brand.name.toLowerCase().replace(/\s+/g, '-'),
  title: brand.name,
  category: brand.category,
  description: brand.description,
  image: brand.image,
  imageAlt: `${brand.name} — ${brand.category}`,
  objectPosition: brand.objectPosition,
  imageContainerClassName: brand.name === 'Hashi' ? 'bg-white' : 'bg-black',
  tags: brand.tags,
}));

export function BrandsSection() {
  return (
    <section
      id="work"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#E5E9F2] bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFE] to-[#F5F7FC] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle top-right lime and bottom-left cobalt accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-16 h-72 w-72 rounded-[42%] bg-gradient-to-bl from-[#C2F81A]/45 via-[#C2F81A]/12 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-[44%] bg-gradient-to-tr from-[#123FFF]/40 via-[#123FFF]/10 to-transparent blur-2xl"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center gap-2.5 text-sm font-medium text-[#4A5268]">
            <span
              className="inline-block h-[3px] w-6 rounded-full bg-[#C2F81A]"
              aria-hidden="true"
            />
            <span>Client Showcase</span>
          </div>

          <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-[-0.025em] text-[#0D1126] sm:text-4xl lg:text-[2.75rem]">
            Brands We&apos;ve Worked With
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#4A5268]">
            Building meaningful brands through creative strategy, digital experiences,
            and business solutions.
          </p>
        </div>

        {/* 3D Circular Brand Showcase */}
        <div className="mt-10 sm:mt-12">
          <CircularGallery items={BRAND_GALLERY_ITEMS} radius={385} autoRotateSpeed={11} />
        </div>
      </div>
    </section>
  );
}
