'use client';

import { useState, useEffect, useCallback } from 'react';
import { organizationsService } from './domain.service.sample';

/**
 * Sample Domain Hook (`features/<domain>/hooks/use<Domain>.js`)
 *
 * Rules:
 * 1. Encapsulates search, filters, pagination, loading, error, and mutation handlers.
 * 2. UI components (`*View.jsx`) consume this hook and NEVER call `api.get/post` directly.
 * 3. Keep each hook focused on one domain resource (<= 150 lines).
 */
export function useOrganizations({ initialLimit = 10 } = {}) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: initialLimit, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Filter state
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  // Debounce search input (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await organizationsService.list({
        page,
        limit: initialLimit,
        search: debouncedSearch || undefined,
        plan: planFilter || undefined,
        status: statusFilter || undefined,
      });
      setItems(res?.data || []);
      if (res?.pagination) {
        setPagination(res.pagination);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to load records');
    } finally {
      setLoading(false);
    }
  }, [page, initialLimit, debouncedSearch, planFilter, statusFilter]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const createItem = useCallback(
    async (payload) => {
      setSubmitting(true);
      try {
        const res = await organizationsService.create(payload);
        await refetch();
        return res;
      } finally {
        setSubmitting(false);
      }
    },
    [refetch]
  );

  const updateItem = useCallback(
    async (id, payload) => {
      setSubmitting(true);
      try {
        const res = await organizationsService.update(id, payload);
        await refetch();
        return res;
      } finally {
        setSubmitting(false);
      }
    },
    [refetch]
  );

  const removeItem = useCallback(
    async (id) => {
      setSubmitting(true);
      try {
        await organizationsService.remove(id);
        await refetch();
      } finally {
        setSubmitting(false);
      }
    },
    [refetch]
  );

  const resetFilters = useCallback(() => {
    setSearch('');
    setPlanFilter('');
    setStatusFilter('');
    setPage(1);
  }, []);

  return {
    items,
    pagination,
    loading,
    submitting,
    error,
    search,
    setSearch,
    planFilter,
    setPlanFilter,
    statusFilter,
    setStatusFilter,
    page,
    setPage,
    resetFilters,
    refetch,
    createItem,
    updateItem,
    removeItem,
  };
}

export default useOrganizations;

