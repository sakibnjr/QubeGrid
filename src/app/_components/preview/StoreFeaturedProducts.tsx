'use client';

import { Plus } from 'lucide-react';
import { PREDEFINED_PRODUCTS } from '@/app/_constants/defaults';
import { cn } from '@/app/_lib/cn';
import type {
  FeaturedProductsSettings,
  PreviewMode,
} from '@/app/_types/theme';

interface StoreFeaturedProductsProps {
  featured: FeaturedProductsSettings;
  previewMode: PreviewMode;
  onAddToBag: () => void;
}

export function StoreFeaturedProducts({
  featured,
  previewMode,
  onAddToBag,
}: StoreFeaturedProductsProps) {
  if (!featured.enabled) return null;

  const isMobile = previewMode === 'mobile';
  const isTablet = previewMode === 'tablet';
  const productMap = new Map(
    PREDEFINED_PRODUCTS.map((product) => [product.id, product])
  );

  const visibleProducts = featured.selectedProductIds
    .map((id) => productMap.get(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, featured.productCount);

  return (
    <section
      id="featured-products"
      className={cn(
        'bg-white',
        isMobile ? 'px-4 py-10' : isTablet ? 'px-6 py-12' : 'px-8 py-16'
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: 'var(--store-secondary)' }}
            >
              Curated Selection
            </p>
            <h2
              className={cn(
                'mt-1 font-semibold tracking-tight text-zinc-900',
                isMobile ? 'text-lg' : 'text-2xl'
              )}
            >
              {featured.heading || 'Featured Products'}
            </h2>
          </div>
          {!isMobile && visibleProducts.length > 0 && (
            <span className="text-xs text-zinc-500">
              Showing {visibleProducts.length}{' '}
              {visibleProducts.length === 1 ? 'item' : 'items'}
            </span>
          )}
        </div>

        {visibleProducts.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-6 py-12 text-center">
            <p className="text-sm font-medium text-zinc-700">
              No products selected
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Select products from the Featured Products tab to populate this
              section.
            </p>
          </div>
        ) : (
          <div
            className={cn(
              'grid gap-5',
              isMobile
                ? 'grid-cols-1'
                : isTablet
                  ? visibleProducts.length === 1
                    ? 'grid-cols-1 max-w-sm'
                    : 'grid-cols-2'
                  : visibleProducts.length === 1
                    ? 'grid-cols-1 max-w-sm'
                    : visibleProducts.length === 2
                      ? 'grid-cols-2'
                      : visibleProducts.length === 3
                        ? 'grid-cols-3'
                        : 'grid-cols-2 xl:grid-cols-4'
            )}
          >
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-zinc-200/80 bg-white transition-shadow hover:shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
                  />
                  {product.badge && (
                    <span
                      className="absolute left-2.5 top-2.5 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: 'var(--store-secondary)',
                        color: 'var(--store-secondary-fg)',
                      }}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div>
                    <p className="text-[11px] text-zinc-500">
                      {product.category}
                    </p>
                    <h3 className="mt-0.5 text-sm font-medium text-zinc-900 leading-snug">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-semibold text-zinc-900">
                        ${product.price}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-xs text-zinc-400 line-through">
                          ${product.compareAtPrice}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={onAddToBag}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-opacity hover:opacity-90 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--store-primary)',
                        color: 'var(--store-primary-fg)',
                      }}
                    >
                      <Plus className="h-3 w-3" />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
