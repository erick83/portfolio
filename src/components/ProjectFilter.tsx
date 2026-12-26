import { useState } from 'react';
import type { ProjectCategory } from '../data/projects';

interface FilterCardItem {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  categories: ProjectCategory[];
  primaryStack: string;
  isPrivate: boolean;
  liveUrl?: string;
  href: string;
  badgeText: string;
  thumbSrc?: string;
  thumbAlt?: string;
}

interface Props {
  items: FilterCardItem[];
  labels: {
    all: string;
    offline: string;
    realtime: string;
    bi: string;
    pos: string;
    openCaseStudy: string;
    liveSite: string;
    privateRepo: string;
  };
}

export default function ProjectFilter({ items, labels }: Props) {
  const [active, setActive] = useState<'all' | ProjectCategory>('all');

  const tabs: { id: 'all' | ProjectCategory; label: string }[] = [
    { id: 'all', label: labels.all },
    { id: 'offline', label: labels.offline },
    { id: 'pos', label: labels.pos },
    { id: 'realtime', label: labels.realtime },
    { id: 'bi', label: labels.bi },
  ];

  const visible = active === 'all' ? items : items.filter((item) => item.categories.includes(active));

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-rule" role="tablist" aria-label="Filter projects">
        {tabs.map((tab) => {
          const isSelected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(tab.id)}
              className={`px-3.5 py-2 min-h-[40px] font-mono text-[12px] tracking-[0.02em] border transition-colors duration-200 ease-in-out cursor-pointer ${
                isSelected
                  ? 'border-ink bg-ink text-paper'
                  : 'border-rule bg-paper-light/60 text-ink-secondary hover:border-ink hover:text-ink'
              }`}
            >
              {isSelected && <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal mr-2 align-middle" aria-hidden="true" />}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Filtered specification list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visible.map((item) => (
          <article
            key={item.slug}
            className="border border-rule bg-paper-light/70 flex flex-col justify-between transition-colors duration-200 ease-in-out hover:border-ink"
          >
            <div>
              <div className="flex items-start justify-between gap-4 p-5 md:p-6 border-b border-rule/80">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[13px] font-bold text-ink-muted tabular-nums">{item.index}</span>
                    <h3 className="font-display font-bold text-[22px] leading-tight text-ink">{item.title}</h3>
                  </div>
                  <p className="text-[14px] font-medium text-ink-secondary mt-1">{item.tagline}</p>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-signal shrink-0 mt-2" aria-hidden="true" />
              </div>

              {item.thumbSrc ? (
                <a href={item.href} className="block border-b border-rule/80 overflow-hidden bg-paper p-3 group">
                  <img
                    src={item.thumbSrc}
                    alt={item.thumbAlt || item.title}
                    className="w-full aspect-[16/9] object-contain transition-transform duration-300 ease-in-out group-hover:scale-[1.015]"
                    loading="lazy"
                  />
                </a>
              ) : (
                <div className="border-b border-rule/80 bg-paper px-5 py-6 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.04em] text-ink-muted uppercase">{item.badgeText}</span>
                  <span className="font-mono text-[11px] text-ink-secondary">{item.primaryStack}</span>
                </div>
              )}

              <div className="p-5 md:p-6">
                <p className="text-[14.5px] leading-relaxed text-ink-secondary">{item.summary}</p>
                <p className="font-mono text-[11.5px] text-ink-muted mt-4">{item.primaryStack}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-6 py-4 border-t border-rule/80 bg-paper/60">
              <a
                href={item.href}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-ink hover:text-signal transition-colors duration-200 ease-in-out"
              >
                <span>{labels.openCaseStudy}</span>
                <span aria-hidden="true">→</span>
              </a>

              <div className="flex items-center gap-3 font-mono text-[11px]">
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-signal hover:underline"
                  >
                    {labels.liveSite} ↗
                  </a>
                ) : (
                  <span className="text-ink-muted">{labels.privateRepo}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
