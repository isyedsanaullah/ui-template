import { apiGet, apiPost, apiPut, apiPatch, apiDelete } from './apiClient';

/**
 * Sample Domain Service (`features/<domain>/services/<domain>.service.js`)
 *
 * Rules:
 * 1. Keep every API endpoint for a domain inside one service file (<= 120 lines).
 * 2. Pure async functions only — NEVER import React hooks, JSX, or toast notifications here.
 * 3. Always accept clean parameter objects and return unwrapped response payloads.
 */
const BASE_PATH = '/organizations';

export const organizationsService = {
  /**
   * Fetch paginated list with search & filters.
   * @param {{ page?: number, limit?: number, search?: string, plan?: string, status?: string }} params
   */
  list(params = {}) {
    return apiGet(BASE_PATH, { params });
  },

  /**
   * Fetch single entity details by ID.
   */
  getById(id) {
    return apiGet(`${BASE_PATH}/${id}`);
  },

  /**
   * Create a new entity.
   */
  create(payload) {
    return apiPost(BASE_PATH, payload);
  },

  /**
   * Update an existing entity.
   */
  update(id, payload) {
    return apiPut(`${BASE_PATH}/${id}`, payload);
  },

  /**
   * Partially update status or state.
   */
  updateStatus(id, status) {
    return apiPatch(`${BASE_PATH}/${id}/status`, { status });
  },

  /**
   * Delete or archive an entity.
   */
  remove(id) {
    return apiDelete(`${BASE_PATH}/${id}`);
  },

  /**
   * Export filtered dataset as a downloadable blob.
   */
  exportCsv(params = {}) {
    return apiGet(`${BASE_PATH}/export`, { params, responseType: 'blob' });
  },
};

export default organizationsService;

