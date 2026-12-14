"use client";

import { HeartIcon } from "@/components/icons";
import { useMarket } from "@/components/market-state";
import { formatPrice, products, type Product, type ProductKind } from "@/data/home";
import { useState } from "react";

export function ProductGrid() {
  const { query } = useMarket();
  const needle = query.trim().toLowerCase();
  const visible = products.filter((product) => {
    if (!needle) return true;
    const haystack = [product.title, product.category, product.abroad ? "из-за рубежа" : ""].join(" ").toLowerCase();
    return haystack.includes(needle);
  });

  return (
    <section aria-label="Товары" className="mx-auto mt-6 max-w-[1440px] px-4 pb-12 sm:px-10">
      {visible.length === 0 ? (
        <p className="py-16 text-center text-muted">Ничего не нашлось по запросу «{query.trim()}».</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 xl:grid-cols-6">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { favoriteIds, toggleFavorite } = useMarket();
  const [frame, setFrame] = useState(0);
  const saved = favoriteIds.includes(product.id);

  return (
    <article className="min-w-0">
      <div className="relative aspect-[208/277] overflow-hidden rounded-2xl bg-well">
        <ProductArt kind={product.kind} hue={product.hues[frame]} />
        <button
          type="button"
          aria-label={saved ? "Убрать из избранного" : "Добавить в избранное"}
          aria-pressed={saved}
          onClick={() => toggleFavorite(product.id)}
          className={`absolute top-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full bg-white shadow-sm ${saved ? "text-sale" : "text-foreground"}`}
        >
          <HeartIcon className="h-5 w-5" filled={saved} />
        </button>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          {product.hues.map((hue, index) => (
            <button
              key={`${product.id}-${hue}`}
              type="button"
              aria-label={`Фото ${index + 1}`}
              onClick={() => setFrame(index)}
              className={`h-1.5 w-1.5 rounded-full ${index === frame ? "bg-foreground" : "bg-foreground/30"}`}
            />
          ))}
        </div>
      </div>
      <h3 className="mt-2 line-clamp-2 min-h-10 text-sm leading-snug">{product.title}</h3>
      <p className="mt-1 text-xs text-muted">{product.pay ? "Цена с картой Яндекс Пэй" : "Цена"}</p>
      <p className={`mt-0.5 text-[21px] leading-none font-bold ${product.pay ? "text-pay" : "text-sale"}`}>
        {formatPrice(product.price)}
        <span className="text-[17px]"> ₽</span>
        {product.pay ? <span className="ml-1 align-middle text-xs font-medium">Пэй</span> : null}
      </p>
      {product.abroad ? <p className="mt-1 text-xs text-muted">Из-за рубежа</p> : null}
    </article>
  );
}

function ProductArt({ kind, hue }: { kind: ProductKind; hue: string }) {
  return (
    <svg viewBox="0 0 208 277" className="h-full w-full" aria-hidden="true">
      <rect width="208" height="277" fill="#f5f3f1" />
      {kind === "phone" ? (
        <g>
          <rect x="62" y="42" width="84" height="168" rx="16" fill={hue} />
          <rect x="74" y="58" width="60" height="118" rx="6" fill="#111111" opacity="0.18" />
          <circle cx="104" cy="192" r="5" fill="#ffffff" opacity="0.8" />
        </g>
      ) : null}
      {kind === "shirt" ? (
        <path d="M48 78 78 62h52l30 16-16 22-14-8v92H78V92L64 100Z" fill={hue} />
      ) : null}
      {kind === "cabinet" ? (
        <g>
          <rect x="46" y="48" width="116" height="170" rx="6" fill={hue} />
          <path d="M104 48v170" stroke="#ffffff" strokeOpacity="0.55" />
          <circle cx="96" cy="132" r="3" fill="#ffffff" />
          <circle cx="112" cy="132" r="3" fill="#ffffff" />
        </g>
      ) : null}
      {kind === "watch" ? (
        <g>
          <rect x="90" y="46" width="28" height="36" rx="6" fill={hue} />
          <circle cx="104" cy="140" r="46" fill={hue} />
          <circle cx="104" cy="140" r="34" fill="#f5f3f1" />
          <path d="M104 140V118M104 140l16 10" stroke="#191817" strokeWidth="3" strokeLinecap="round" />
          <rect x="90" y="186" width="28" height="36" rx="6" fill={hue} />
        </g>
      ) : null}
      {kind === "headphones" ? (
        <g fill="none" stroke={hue} strokeWidth="14" strokeLinecap="round">
          <path d="M58 150a46 46 0 0 1 92 0" />
          <rect x="42" y="142" width="24" height="42" rx="8" fill={hue} stroke="none" />
          <rect x="142" y="142" width="24" height="42" rx="8" fill={hue} stroke="none" />
        </g>
      ) : null}
      {kind === "appliance" ? (
        <g>
          <rect x="54" y="58" width="100" height="140" rx="18" fill={hue} />
          <circle cx="104" cy="118" r="28" fill="#ffffff" opacity="0.45" />
          <rect x="78" y="206" width="52" height="10" rx="5" fill={hue} />
        </g>
      ) : null}
      {kind === "swim" ? (
        <path d="M78 70h52l8 28c8 36-4 92-34 118-30-26-42-82-34-118Z" fill={hue} />
      ) : null}
      {kind === "pendant" ? (
        <g>
          <path d="M70 70h68" stroke={hue} strokeWidth="8" strokeLinecap="round" />
          <path d="M104 70v34" stroke={hue} strokeWidth="4" />
          <circle cx="104" cy="140" r="28" fill={hue} />
        </g>
      ) : null}
      {kind === "trimmer" ? (
        <g>
          <rect x="86" y="48" width="36" height="22" rx="4" fill={hue} />
          <rect x="78" y="70" width="52" height="130" rx="16" fill={hue} />
          <rect x="92" y="96" width="24" height="70" rx="8" fill="#ffffff" opacity="0.35" />
        </g>
      ) : null}
      {kind === "panel" ? (
        <g>
          {Array.from({ length: 7 }, (_, index) => (
            <rect key={index} x={48 + index * 16} y="54" width="10" height="160" rx="3" fill={hue} opacity={0.55 + (index % 3) * 0.15} />
          ))}
        </g>
      ) : null}
    </svg>
  );
}
