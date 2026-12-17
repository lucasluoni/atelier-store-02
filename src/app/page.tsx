import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import { EditorialImage } from "@/components/home/editorial-image";
import { PlusIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  campaigns,
  categories,
  editorialPair,
  featureTile,
  hero,
  products,
  servicesImage,
} from "@/lib/sample-data";

// The wide editorial tile is inserted after this many products, so it starts
// a new row at 4 columns and fills the end of a row at 3.
const FEATURE_TILE_AFTER = 4;

export default function HomePage() {
  return (
    <>
      <SiteHeader variant="overlay" />

      <main className="flex-1">
        {/* Hero */}
        <EditorialImage
          campaign={hero}
          as="h1"
          preload
          sizes="100vw"
          className="min-h-[85svh] lg:min-h-0 lg:aspect-[16/9]"
        />

        {/* Category shortcuts */}
        <section aria-labelledby="categories-title" className="section">
          <h2 id="categories-title" className="sr-only">
            Shop by category
          </h2>
          <ul className="grid-categories">
            {categories.map((category) => (
              <li key={category.href}>
                <Link href={category.href} className="group block">
                  <div className="card-product-media">
                    <Image
                      src={category.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="link-quiet mt-4 block text-center text-small">{category.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Campaign bands */}
        <section aria-label="Campaigns" className="stack-editorial">
          {campaigns.map((campaign) => (
            <EditorialImage
              key={campaign.href}
              campaign={campaign}
              sizes="100vw"
              className="media-hero"
            />
          ))}
        </section>

        {/* Featured products */}
        <section aria-labelledby="new-arrivals-title" className="section">
          <div className="container-prose mb-10 text-center lg:mb-14">
            <h2 id="new-arrivals-title" className="heading-section">
              New Arrivals
            </h2>
            <p className="mt-3 text-small text-muted-strong">
              The latest pieces from the season, selected by our atelier.
            </p>
          </div>

          <div className="grid-products">
            {products.map((product, index) => (
              <Fragment key={product.id}>
                {index === FEATURE_TILE_AFTER ? (
                  <EditorialImage
                    campaign={featureTile}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="tile-feature min-h-[24rem]"
                    as="h3"
                  />
                ) : null}
                <ProductCard product={product} />
              </Fragment>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link href="/new" className="btn btn-primary">
              View all
            </Link>
          </div>
        </section>

        {/* Editorial pair */}
        <section aria-label="Collections" className="grid-split">
          {editorialPair.map((campaign) => (
            <EditorialImage
              key={campaign.href}
              campaign={campaign}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-portrait"
            />
          ))}
        </section>

        {/* Services */}
        <section aria-labelledby="services-title" className="section container-prose text-center">
          <h2 id="services-title" className="eyebrow">
            Atelier Services
          </h2>
          <p className="mt-3 text-small text-muted-strong">
            From private appointments to complimentary alterations, we are here to help.
          </p>
          <div className="relative mx-auto mt-10 aspect-square w-full max-w-[22.5rem] bg-surface">
            <Image src={servicesImage.src} alt={servicesImage.alt} fill sizes="360px" className="object-cover" />
          </div>
          <h3 className="heading-section mt-8">
            <Link href="/services/appointment" className="link-quiet">
              Book an Appointment
            </Link>
          </h3>
          <Link href="/stores" className="link-muted mt-6 inline-block">
            Find a Boutique
          </Link>
        </section>

        {/* Newsletter intro + subscribe band */}
        <section aria-labelledby="letters-title">
          <div className="container-prose pb-section text-center">
            <h2 id="letters-title" className="heading-section">
              Letters from the Atelier
            </h2>
            <p className="mt-3">
              Be the first to hear about new collections, private events and stories from our workshops.
            </p>
          </div>
          <div className="surface-night-raised flex justify-center py-8">
            <a href="#newsletter" className="btn btn-plain text-small">
              <PlusIcon width={16} height={16} />
              Subscribe
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
