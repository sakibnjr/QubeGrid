'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/app/_lib/cn';
import { sanitizeHref } from '@/app/_lib/themeStyle';
import type { HeroSettings, PreviewMode } from '@/app/_types/theme';

interface StoreHeroProps {
  hero: HeroSettings;
  previewMode: PreviewMode;
}

export function StoreHero({ hero, previewMode }: StoreHeroProps) {
  const [brokenBgUrl, setBrokenBgUrl] = useState<string | null>(null);

  if (!hero.enabled) return null;

  const isMobile = previewMode === 'mobile';
  const hasValidImage =
    Boolean(hero.backgroundImageUrl.trim()) &&
    brokenBgUrl !== hero.backgroundImageUrl;

  return (
    <section
      className={cn(
        'relative overflow-hidden bg-zinc-900 text-white',
        isMobile ? 'min-h-[340px]' : 'min-h-[440px]'
      )}
    >
      {hasValidImage ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hero.backgroundImageUrl}
            alt=""
            onError={() => setBrokenBgUrl(hero.backgroundImageUrl)}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/75 via-zinc-950/45 to-zinc-950/20" />
        </>
      ) : (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'var(--store-primary)' }}
        />
      )}

      <div
        className={cn(
          'relative mx-auto flex h-full flex-col justify-center',
          isMobile
            ? 'min-h-[340px] px-5 py-12'
            : 'min-h-[440px] max-w-6xl px-8 py-20'
        )}
      >
        <div className="max-w-xl">
          <h1
            className={cn(
              'font-semibold tracking-tight text-white',
              isMobile ? 'text-2xl leading-snug' : 'text-4xl leading-[1.15]'
            )}
          >
            {hero.heading || 'Hero Heading'}
          </h1>

          {hero.subheading && (
            <p
              className={cn(
                'mt-3 leading-relaxed text-zinc-200',
                isMobile ? 'text-xs' : 'text-sm sm:text-base'
              )}
            >
              {hero.subheading}
            </p>
          )}

          {hero.buttonText && (
            <div className="mt-6">
              <a
                href={sanitizeHref(hero.buttonUrl)}
                onClick={(event) => event.preventDefault()}
                className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-semibold tracking-wide transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--store-primary)',
                  color: 'var(--store-primary-fg)',
                }}
              >
                <span>{hero.buttonText}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
