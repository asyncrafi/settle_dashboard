const API_BASE = typeof window === 'undefined'
  ? (process.env.INTERNAL_BACKEND_URL || 'http://127.0.0.1:8001') + '/api/v1'
  : '/api/backend';

export async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  // Strip trailing slashes to avoid Next.js 308 redirect on route handlers
  const [pathname, search] = path.split('?');
  const cleanPath = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
  const url = `${API_BASE}/${cleanPath}${search ? `?${search}` : ''}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`API error ${res.status}: ${res.statusText}`);
    }

    return await res.json();
  } catch (err: any) {
    console.error(`Failed to fetch ${url}:`, err);
    throw err;
  }
}

export const api = {
  getStats: () => fetchApi<{ stats: any; stages: any[]; recent_reports: any[]; recent_audit: any[] }>('/dashboard/stats/'),
  getStages: (stream?: string) => fetchApi<any[]>(`/stages/${stream ? `?stream=${stream}` : ''}`),
  getStageDetail: (key: string) => fetchApi<any>(`/stages/${key}/`),
  updateStage: (key: string, data: any) => fetchApi<any>(`/stages/${key}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  getTasks: (params?: { stage?: string; province?: string; status?: string; q?: string }) => {
    const qp = new URLSearchParams();
    if (params?.stage) qp.set('stage', params.stage);
    if (params?.province) qp.set('province', params.province);
    if (params?.status) qp.set('status', params.status);
    if (params?.q) qp.set('q', params.q);
    const qs = qp.toString();
    return fetchApi<any[]>(`/tasks-manage/${qs ? `?${qs}` : ''}`);
  },
  getTaskDetail: (id: string) => fetchApi<any>(`/tasks-manage/${id}/`),
  updateTask: (id: string, data: any) => fetchApi<any>(`/tasks-manage/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  setTaskStatus: (id: string, status: string) => fetchApi<any>(`/tasks-manage/${id}/status/`, { method: 'POST', body: JSON.stringify({ status }) }),
  createTask: (data: any) => fetchApi<any>('/tasks-manage/', { method: 'POST', body: JSON.stringify(data) }),
  addChecklistItem: (taskId: string, data: any) => fetchApi<any>(`/tasks-manage/${taskId}/checklist/`, { method: 'POST', body: JSON.stringify(data) }),
  updateChecklistItem: (taskId: string, itemId: string, data: any) => fetchApi<any>(`/tasks-manage/${taskId}/checklist/${itemId}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteChecklistItem: (taskId: string, itemId: string) => fetchApi<any>(`/tasks-manage/${taskId}/checklist/${itemId}/`, { method: 'DELETE' }),
  addContentBlock: (taskId: string, data: any) => fetchApi<any>(`/tasks-manage/${taskId}/blocks/`, { method: 'POST', body: JSON.stringify(data) }),
  updateContentBlock: (blockId: string, data: any) => fetchApi<any>(`/blocks/${blockId}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteContentBlock: (blockId: string) => fetchApi<any>(`/blocks/${blockId}/`, { method: 'DELETE' }),
  getPlaces: (params?: { kind?: string; category?: string }) => {
    const qp = new URLSearchParams();
    if (params?.kind) qp.set('kind', params.kind);
    if (params?.category) qp.set('category', params.category);
    const qs = qp.toString();
    return fetchApi<any[]>(`/places/${qs ? `?${qs}` : ''}`);
  },
  getPlaceCategories: () => fetchApi<any[]>('/place-categories/'),
  createPlace: (data: any) => fetchApi<any>('/places/', { method: 'POST', body: JSON.stringify(data) }),
  updatePlace: (id: string, data: any) => fetchApi<any>(`/places/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deletePlace: (id: string) => fetchApi<any>(`/places/${id}/`, { method: 'DELETE' }),
  getPathways: () => fetchApi<any[]>('/pathways/'),
  createPathway: (data: any) => fetchApi<any>('/pathways/', { method: 'POST', body: JSON.stringify(data) }),
  updatePathway: (id: string, data: any) => fetchApi<any>(`/pathways/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deletePathway: (id: string) => fetchApi<any>(`/pathways/${id}/`, { method: 'DELETE' }),
  getPartners: () => fetchApi<any[]>('/partners/'),
  updatePartner: (id: string, data: any) => fetchApi<any>(`/partners/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  getOffers: () => fetchApi<any[]>('/offers/'),
  getUsers: (role?: string) => fetchApi<any[]>(`/users/${role ? `?role=${role}` : ''}`),
  updateUser: (id: string, data: any) => fetchApi<any>(`/users/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  createUser: (data: any) => fetchApi<any>('/users/', { method: 'POST', body: JSON.stringify(data) }),
  getReports: () => fetchApi<any[]>('/ops/reports/'),
  updateReportStatus: (id: string, status: string) => fetchApi<any>(`/ops/reports/${id}/status/`, { method: 'POST', body: JSON.stringify({ status }) }),
  getSources: () => fetchApi<any[]>('/ops/sources/'),
  getAuditLogs: () => fetchApi<any[]>('/ops/audit/'),
  getProvinces: () => fetchApi<any[]>('/provinces/'),
};
