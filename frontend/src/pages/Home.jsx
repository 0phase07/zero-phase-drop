import { Hero } from "@/sections/home/Hero";
import { DropIntro } from "@/sections/home/DropIntro";
import { Manifesto } from "@/sections/home/Manifesto";
import { Featured } from "@/sections/home/Featured";
import { Chamber } from "@/sections/home/Chamber";
import { Categories } from "@/sections/home/Categories";
import { Philosophy } from "@/sections/home/Philosophy";
import { Gallery } from "@/sections/home/Gallery";
import { Quality } from "@/sections/home/Quality";
import { PosterBanner } from "@/sections/home/PosterBanner";
import { Community } from "@/sections/home/Community";
import { Newsletter } from "@/sections/home/Newsletter";
import { usePageMeta } from "@/lib/usePageMeta";

// Homepage section order — maps 1:1 to templates/index.json in Shopify.
export default function Home() {
  usePageMeta(null, "0PHASE — premium contemporary streetwear. The next phase starts at zero.");
  return (
    <>
      <Hero />
      <DropIntro />
      <Manifesto />
      <Featured />
      <Chamber />
      <Categories />
      <Philosophy />
      <Gallery />
      <Quality />
      <PosterBanner />
      <Community />
      <Newsletter />
    </>
  );
}
