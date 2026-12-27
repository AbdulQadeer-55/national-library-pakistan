import { useEffect, useState } from 'react'
import { mergeNews } from '@/data/liveNews'
import type { FeedItem } from '@/data/liveNews'
import { news } from '@/data/news'
import type { NewsItem } from '@/data/news'

let request: Promise<readonly NewsItem[]> | undefined
let loaded: readonly NewsItem[] | undefined
function load() {
  request ??= fetch(import.meta.env.BASE_URL + 'media/news/feed.json', { cache: 'no-cache' })
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then((feed: { items: FeedItem[] }) => mergeNews(feed.items))
    // Without the feed, the written stories still appear.
    .catch(() => news)
    .then((stories) => (loaded = stories))
  return request
}

/** Every story, newest first. `ready` turns true once the live feed has answered. */
export function useNews() {
  const [stories, setStories] = useState(loaded)
  useEffect(() => {
    let current = true
    void load().then((next) => { if (current) setStories(next) })
    return () => { current = false }
  }, [])
  return { stories: stories ?? news, ready: Boolean(stories) }
}
