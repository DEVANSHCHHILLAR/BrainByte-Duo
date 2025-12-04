// API client utilities for frontend requests
async function apiCall<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  })

  if (!res.ok) {
    throw new Error(`API Error: ${res.statusText}`)
  }

  return res.json()
}

export const api = {
  reels: {
    getRecommended: () => apiCall("/reels/recommended"),
    getByCategory: (category: string) => apiCall(`/reels/category/${category}`),
    getById: (id: string) => apiCall(`/reels/${id}`),
    create: (data: any) => apiCall("/reels", { method: "POST", body: JSON.stringify(data) }),
    like: (id: string) => apiCall(`/reels/${id}/like`, { method: "POST" }),
    unlike: (id: string) => apiCall(`/reels/${id}/unlike`, { method: "POST" }),
  },
  progress: {
    updateProgress: (reelId: string, data: any) =>
      apiCall(`/progress/${reelId}`, { method: "POST", body: JSON.stringify(data) }),
    getStats: () => apiCall("/progress/stats"),
  },
  gamification: {
    getStats: () => apiCall("/gamification/stats"),
    claimStreak: () => apiCall("/gamification/streak", { method: "POST" }),
  },
}
