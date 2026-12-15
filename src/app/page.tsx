//page.tsx
import { Suspense } from "react";
import StarField from "@/components/StarField";
import PhotoSwiperLoader from "@/components/PhotoSwiperLoader";
import ShootingStar from "@/components/ShootingStar";
import LinksVault from "@/components/LinkVault";

export default function Home() {
  const pass = process.env.LINKS_PASSWORD ?? "";
  console.log("pass: ", pass);
  return (
    <main className="nooshmak-page">
      <StarField />
      <ShootingStar />

      <section className="hero">
        <h1 className="hero__name">Nooshmak</h1>
        <p className="hero__subtitle">
          Some little souls leave the biggest pawprints.
        </p>
        <div className="hero__text">
          <p>
            He was only here for a little while, but somehow, he made that
            little while mean so much.
          </p>
          <p>
            A tiny orange soul, a little bundle of curiosity, and a heart that
            made an ordinary place feel warmer.
          </p>
          <p>
            This little corner of the universe is yours, Nooshmak. And here, you
            will always have a home.
          </p>
        </div>
      </section>

      <section className="album" aria-label="Photos of Nooshmak">
        <Suspense
          fallback={
            <div
              className="photo-swiper photo-swiper--placeholder"
              aria-hidden="true"
            />
          }
        >
          <PhotoSwiperLoader />
        </Suspense>
      </section>

      <section className="closing">
        <h2 className="closing__heading">
          Somewhere in the stars, there&rsquo;s a little orange light.
        </h2>
        <div className="closing__text">
          <p>
            Perhaps the universe is made of more than planets, stars, and
            endless galaxies.
          </p>
          <p>
            Perhaps it&rsquo;s also made of little moments, tiny lives, and the
            love we leave behind.
          </p>
          <p>
            And somewhere in that enormous universe, there will always be a
            little space for Nooshmak.
          </p>
          <p>
            A little orange light that once made someone&rsquo;s world brighter.
          </p>
          <p>Not forgotten. Not replaced. Just forever loved.</p>
        </div>
        <LinksVault pass={pass} />
      </section>
    </main>
  );
}
