import Image from "next/image";
import Link from "next/link";

import { formatPrice, type Product } from "@/lib/sample-data";

// Image widths per grid breakpoint: 2 → 3 → 4 columns, edge to edge.
const SIZES = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card-product group">
      <Link href={product.href} className="card-product-media block" tabIndex={-1} aria-hidden="true">
        {product.badge ? <span className="card-product-badge">{product.badge}</span> : null}
        <Image
          src={product.image.src}
          alt=""
          fill
          sizes={SIZES}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="card-product-info">
        <h3 className="card-product-name">
          <Link href={product.href} className="link-quiet">
            {product.name}
          </Link>
        </h3>
        <p className="text-small text-muted-strong">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
