'use client';

import { useI18nContext } from './context';

const FALLBACK_STRINGS: Record<string, string> = {
  'errors.global.title': 'Something went wrong',
  'errors.global.description': 'An unexpected error occurred. Please try again.',
  'errors.global.retry': 'Try again',
  'errors.global.retryAriaLabel': 'Retry loading page',
  'errors.global.detailsLabel': 'Error details',
  'errors.global.errorIdLabel': 'Error ID',
  'errors.dashboard.title': 'Dashboard error',
  'errors.dashboard.description': 'Unable to load your dashboard right now.',
  'errors.actions.retry': 'Try again',
  'errors.actions.backToHome': 'Back to home',
  'errors.actions.retryAriaLabel': 'Retry dashboard',
  'errors.notFound.code': '404',
  'errors.notFound.title': 'Page not found',
  'errors.notFound.description': 'The page you are looking for does not exist or has been moved.',
  'errors.notFound.searchPlaceholder': 'Search properties…',
  'errors.notFound.searchLabel': 'Search listings',
  'errors.notFound.searchHint': 'Enter a destination or keyword',
  'errors.notFound.navigationLabel': 'Not found navigation',
  'errors.notFound.backHome': 'Back to home',
  'errors.notFound.browseListings': 'Browse properties',
};

function resolvePath(obj: unknown, path: string): string | undefined {
  let curr: unknown = obj;
  for (const part of path.split('.')) {
    if (curr === null || typeof curr !== 'object' || !(part in curr)) {
      return undefined;
    }
    curr = (curr as Record<string, unknown>)[part];
  }
  return typeof curr === 'string' ? curr : undefined;
}

export function useI18n() {
  const ctx = useI18nContext();

  const t = (key: string, params?: Record<string, string | number>): string => {
    let text = resolvePath(ctx.messages, key) ?? FALLBACK_STRINGS[key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      }
    }
    return text;
  };

  return {
    ...ctx,
    t,
  };
}
