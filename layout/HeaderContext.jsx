'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const HeaderStateContext = createContext(null);
const HeaderDispatchContext = createContext(null);

function areActionsEqual(a, b) {
  if (!a && !b) return true;
  if (!a || !b) return false;
  return (
    a.label === b.label &&
    a.shortLabel === b.shortLabel &&
    a.icon === b.icon &&
    a.variant === b.variant &&
    Boolean(a.loading) === Boolean(b.loading) &&
    Boolean(a.disabled) === Boolean(b.disabled)
  );
}

function areExportsEqual(a = [], b = []) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (
      a[i].label !== b[i].label ||
      a[i].icon === b[i].icon ? false : true
    ) {
      return false;
    }
    if (
      Boolean(a[i].loading) !== Boolean(b[i].loading) ||
      Boolean(a[i].disabled) !== Boolean(b[i].disabled)
    ) {
      return false;
    }
  }
  return true;
}

function isSameHeaderConfig(prev, next) {
  if (!prev && !next) return true;
  if (!prev || !next) return false;
  return (
    prev.title === next.title &&
    prev.backTo === next.backTo &&
    Boolean(prev.hasRefresh) === Boolean(next.hasRefresh) &&
    Boolean(prev.refreshing) === Boolean(next.refreshing) &&
    prev.extraActions === next.extraActions &&
    areActionsEqual(prev.primaryAction, next.primaryAction) &&
    areExportsEqual(prev.exportOptions, next.exportOptions)
  );
}

export function HeaderProvider({ children }) {
  const [headerConfig, setHeaderConfigState] = useState(null);

  const setHeaderConfig = useCallback((next) => {
    setHeaderConfigState((prev) => (isSameHeaderConfig(prev, next) ? prev : next));
  }, []);

  const clearHeaderConfig = useCallback(() => {
    setHeaderConfigState(null);
  }, []);

  const dispatch = useMemo(
    () => ({ setHeaderConfig, clearHeaderConfig }),
    [setHeaderConfig, clearHeaderConfig]
  );

  return (
    <HeaderStateContext.Provider value={headerConfig}>
      <HeaderDispatchContext.Provider value={dispatch}>{children}</HeaderDispatchContext.Provider>
    </HeaderStateContext.Provider>
  );
}

export function useHeaderConfig() {
  return useContext(HeaderStateContext);
}

/**
 * Registers dynamic per-page header controls inside MainTemplate / HeaderProvider.
 * Clears automatically on unmount.
 */
export function usePageHeader(config) {
  const dispatch = useContext(HeaderDispatchContext);
  const latestRef = useRef(config);

  useEffect(() => {
    latestRef.current = config;
    if (!dispatch) return;

    dispatch.setHeaderConfig({
      title: config?.title ?? null,
      backTo: config?.backTo ?? null,
      hasRefresh: Boolean(config?.onRefresh),
      refreshing: Boolean(config?.refreshing),
      onRefresh: (...args) => latestRef.current?.onRefresh?.(...args),
      primaryAction: config?.primaryAction
        ? {
            label: config.primaryAction.label,
            shortLabel: config.primaryAction.shortLabel,
            icon: config.primaryAction.icon,
            variant: config.primaryAction.variant || 'primary',
            loading: Boolean(config.primaryAction.loading),
            disabled: Boolean(config.primaryAction.disabled),
            onClick: (...args) => latestRef.current?.primaryAction?.onClick?.(...args),
          }
        : null,
      exportOptions: Array.isArray(config?.exportOptions)
        ? config.exportOptions.map((opt, idx) => ({
            label: opt.label,
            icon: opt.icon,
            loading: Boolean(opt.loading),
            disabled: Boolean(opt.disabled),
            onClick: (...args) => latestRef.current?.exportOptions?.[idx]?.onClick?.(...args),
          }))
        : [],
      extraActions: config?.extraActions ?? null,
    });
  }, [dispatch, config]);

  useEffect(() => {
    return () => {
      dispatch?.clearHeaderConfig();
    };
  }, [dispatch]);
}

export default HeaderProvider;
