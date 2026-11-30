import { DEFAULT_VIDEO_CATALOG } from '../data/selectedWork'
import { getCloudflareEnvConfig } from './cloudflareMedia'
import type { EditingWorkItem, VideoCatalogPayload } from '../types/video'

function isValidWorkItem(item: unknown): item is EditingWorkItem {
  if (!item || typeof item !== 'object') return false
  const record = item as Partial<EditingWorkItem>
  return (
    typeof record.id === 'string' &&
    typeof record.title === 'string' &&
    typeof record.category === 'string' &&
    typeof record.media === 'object' &&
    record.media !== null &&
    typeof record.media.posterUrl === 'string'
  )
}

/**
 * Loads the portfolio video catalog from an optional Admin-backed Cloudflare
 * Worker JSON endpoint (`VITE_VIDEO_CATALOG_URL`), falling back cleanly to the
 * bundled catalog when no remote backend is connected yet.
 */
export async function loadVideoCatalog(signal?: AbortSignal): Promise<VideoCatalogPayload> {
  const { catalogUrl, channelUrl } = getCloudflareEnvConfig()

  if (!catalogUrl) {
    return DEFAULT_VIDEO_CATALOG
  }

  try {
    const response = await fetch(catalogUrl, {
      signal,
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      throw new Error(`Catalog HTTP ${response.status}`)
    }
    const payload = (await response.json()) as Partial<VideoCatalogPayload>
    const items = Array.isArray(payload.items)
      ? payload.items
          .filter(isValidWorkItem)
          .filter((item) => item.published !== false)
          .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999))
      : DEFAULT_VIDEO_CATALOG.items

    return {
      version: typeof payload.version === 'number' ? payload.version : DEFAULT_VIDEO_CATALOG.version,
      updatedAt:
        typeof payload.updatedAt === 'string' ? payload.updatedAt : DEFAULT_VIDEO_CATALOG.updatedAt,
      channelLabel:
        typeof payload.channelLabel === 'string'
          ? payload.channelLabel
          : DEFAULT_VIDEO_CATALOG.channelLabel,
      channelUrl:
        typeof payload.channelUrl === 'string' && payload.channelUrl.trim()
          ? payload.channelUrl.trim()
          : channelUrl || DEFAULT_VIDEO_CATALOG.channelUrl,
      items: items.length > 0 ? items : DEFAULT_VIDEO_CATALOG.items,
    }
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      throw err
    }
    return DEFAULT_VIDEO_CATALOG
  }
}
