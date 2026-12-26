import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { ProjectCategory } from '../data/projects';

export interface MiniTopology {
  left: string;
  center: string;
  right: string;
}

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
  topology?: MiniTopology;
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
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: { id: 'all' | ProjectCategory; label: string }[] = [
    { id: 'all', label: labels.all },
    { id: 'offline', label: labels.offline },
    { id: 'pos', label: labels.pos },
    { id: 'realtime', label: labels.realtime },
    { id: 'bi', label: labels.bi },
  ];

  const visible = active === 'all' ? items : items.filter((item) => item.categories.includes(active));

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;
    else return;

    e.preventDefault();
    setActive(tabs[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  }

  return (
    <div>
      {/* Filter tabs: single-row horizontal scroll on mobile, wrapping on md+ */}
      <div
        className="flex flex-nowrap overflow-x-auto md:flex-wrap items-center gap-2 pb-4 mb-8 border-b border-rule"
        role="tablist"
        aria-label="Filter projects"
      >
        {tabs.map((tab, idx) => {
          const isSelected = active === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="projects-tabpanel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`px-3.5 py-2.5 min-h-[44px] shrink-0 font-mono text-[12px] tracking-[0.02em] border transition-colors duration-200 ease-in-out cursor-pointer ${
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
      <div
        id="projects-tabpanel"
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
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
                <a
                  href={item.href}
                  className="block border-b border-rule/80 bg-paper px-5 py-8 md:py-10 hover:bg-paper-muted/40 transition-colors duration-200 ease-in-out"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[12px] tracking-[0.03em] text-ink-muted uppercase">
                      {item.badgeText}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-signal shrink-0" aria-hidden="true" />
                  </div>
                  {item.topology && (
                    <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 font-mono text-[12px]">
                      <div className="border border-rule-strong/80 bg-paper-light px-2.5 py-2 text-center text-ink truncate">
                        {item.topology.left}
                      </div>
                      <span className="text-ink-muted" aria-hidden="true">→</span>
                      <div className="border border-ink bg-ink px-2.5 py-2 text-center text-paper truncate">
                        {item.topology.center}
                      </div>
                      <span className="text-ink-muted" aria-hidden="true">→</span>
                      <div className="border border-rule-strong/80 bg-paper-light px-2.5 py-2 text-center text-ink truncate">
                        {item.topology.right}
                      </div>
                    </div>
                  )}
                </a>
              )}

              <div className="p-5 md:p-6">
                <p className="text-[14.5px] leading-relaxed text-ink-secondary max-w-[65ch]">{item.summary}</p>
                <p className="font-mono text-[12px] text-ink-muted mt-4">{item.primaryStack}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-6 py-4 border-t border-rule/80 bg-paper/60">
              <a
                href={item.href}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-ink hover:text-signal-fill transition-colors duration-200 ease-in-out min-h-[36px]"
              >
                <span>{labels.openCaseStudy}</span>
                <span aria-hidden="true">→</span>
              </a>

              <div className="flex items-center gap-3 font-mono text-[12px]">
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink font-semibold underline decoration-signal decoration-2 hover:text-signal-fill transition-colors duration-200 ease-in-out"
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
