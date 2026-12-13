import axios, { type AxiosResponse } from 'axios'

const API_BASE = 'https://juicewrldapi.com/juicewrld'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: {
    'Accept': 'application/json',
  },
})

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data || error.message)
    return Promise.reject(new Error(error.message || 'API request failed'))
  }
)

export interface Song {
  id: number
  public_id: number
  name: string
  original_key: string
  category: string
  era: {
    id: number
    name: string
    description: string
    time_frame: string
    play_count: number
  }
  path: string
  track_titles: string[]
  credited_artists: string
  producers: string
  engineers: string
  recording_locations: string
  record_dates: string
  length: string
  bitrate: string
  bpm: string
  key: string
  bpm_source: string
  key_source: string
  bpm_confidence: number | null
  key_confidence: number | null
  additional_information: string
  file_names: string
  instrumentals: string
  preview_date: string
  release_date: string
  dates: string
  session_titles: string
  session_tracking: string
  instrumental_names: string
  groupbuy_info: {
    additional_info: string
    price: string
    start_date: string
    end_date: string
    blind: boolean
    finished: boolean
    surfaced_with_og: boolean
  }
  lyrics: string
}

export interface StatsResponse {
  total_songs: number
  category_stats: Record<string, number>
  era_stats: Record<string, number>
}

export interface PaginatedSongs {
  count: number
  next: string | null
  previous: string | null
  results: Song[]
}

export const songsApi = {
  getStats: () => api.get<StatsResponse>('/stats/').then(r => r.data),
  getSongs: (params?: { page?: number; page_size?: number; category?: string; era?: string; search?: string }) =>
    api.get<PaginatedSongs>('/songs/', { params }).then(r => r.data),
  getSong: (id: number) => api.get<Song>(`/songs/${id}/`).then(r => r.data),
  getCategories: () => api.get<string[]>('/categories/').then(r => r.data),
  getEras: () => api.get<{ id: number; name: string; description: string; time_frame: string; play_count: number }[]>('/eras/').then(r => r.data),
}

export const downloadUrl = (path: string) => `${API_BASE}/files/download/?path=${encodeURIComponent(path)}`

export default api