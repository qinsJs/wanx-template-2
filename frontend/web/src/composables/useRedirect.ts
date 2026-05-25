import { useRoute, useRouter, type RouteLocationRaw } from "vue-router";

export interface UseRedirectOptions {
  /**
   * Query key used by route guards to carry the original target path.
   */
  queryKey?: string;
  /**
   * Target used when no redirect query exists.
   */
  fallback?: RouteLocationRaw;
  /**
   * Whether query values should be decoded before pushing.
   */
  decode?: boolean;
}

const DEFAULT_QUERY_KEY = "redirect";
const DEFAULT_FALLBACK: RouteLocationRaw = "/";

function resolveQueryValue(value: unknown): string | null {
  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value)) {
    const firstValue = value.find((item): item is string => typeof item === "string");
    return firstValue ?? null;
  }

  return null;
}

export function useRedirect(options: UseRedirectOptions = {}) {
  const router = useRouter();
  const route = useRoute();

  const queryKey = options.queryKey ?? DEFAULT_QUERY_KEY;
  const fallback = options.fallback ?? DEFAULT_FALLBACK;
  const shouldDecode = options.decode ?? true;

  function getRedirectTarget(fallbackTarget: RouteLocationRaw = fallback): RouteLocationRaw {
    const redirect = resolveQueryValue(route.query[queryKey]);

    if (!redirect) {
      return fallbackTarget;
    }

    return shouldDecode ? decodeURIComponent(redirect) : redirect;
  }

  function redirect(fallbackTarget?: RouteLocationRaw): Promise<unknown> {
    return router.push(getRedirectTarget(fallbackTarget));
  }

  return {
    getRedirectTarget,
    redirect,
  };
}
