import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { CapabilitySlug, IndustrySlug, Region } from '@/types/domain';

export interface UrlFilterState {
  industries: IndustrySlug[];
  capabilities: CapabilitySlug[];
  regions: Region[];
  q: string;
}

const EMPTY: UrlFilterState = { industries: [], capabilities: [], regions: [], q: '' };

function readList<T extends string>(params: URLSearchParams, key: string): T[] {
  const raw = params.get(key);
  if (!raw) return [];
  return raw.split(',').filter(Boolean) as T[];
}

function writeList(params: URLSearchParams, key: string, values: string[]) {
  if (values.length === 0) params.delete(key);
  else params.set(key, values.join(','));
}

export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<UrlFilterState>(() => {
    return {
      industries: readList<IndustrySlug>(searchParams, 'industry'),
      capabilities: readList<CapabilitySlug>(searchParams, 'capability'),
      regions: readList<Region>(searchParams, 'region'),
      q: searchParams.get('q') ?? '',
    };
  }, [searchParams]);

  const update = useCallback(
    (mutator: (next: UrlFilterState) => UrlFilterState, opts?: { replace?: boolean }) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const draft: UrlFilterState = {
            industries: readList<IndustrySlug>(next, 'industry'),
            capabilities: readList<CapabilitySlug>(next, 'capability'),
            regions: readList<Region>(next, 'region'),
            q: next.get('q') ?? '',
          };
          const result = mutator(draft);
          writeList(next, 'industry', result.industries);
          writeList(next, 'capability', result.capabilities);
          writeList(next, 'region', result.regions);
          if (result.q.trim().length === 0) next.delete('q');
          else next.set('q', result.q);
          return next;
        },
        { replace: opts?.replace }
      );
    },
    [setSearchParams]
  );

  const toggle = useCallback(
    (key: 'industries' | 'capabilities' | 'regions', value: string) => {
      update((draft) => {
        const list = draft[key] as string[];
        const has = list.includes(value);
        const nextList = has ? list.filter((v) => v !== value) : [...list, value];
        return { ...draft, [key]: nextList } as UrlFilterState;
      });
    },
    [update]
  );

  const setSearch = useCallback(
    (q: string) => update((draft) => ({ ...draft, q }), { replace: true }),
    [update]
  );

  const clearAll = useCallback(() => update(() => EMPTY), [update]);

  const isActive = filters.industries.length + filters.capabilities.length + filters.regions.length + (filters.q ? 1 : 0) > 0;

  return { filters, toggle, setSearch, update, clearAll, isActive };
}
