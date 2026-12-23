import { IconCollections, IconExplore, IconHistory, IconHome, IconLikedVideos, IconPlaylists, IconShorts, IconSubscriptions, IconTV, IconWatchLater } from '@/components/ui/Icons'
import type { ComponentChildren } from 'preact'

export type SidebarItem = {
  name: string
  path: string
  type?: string
  Icon: ({ active }: { active?: boolean | undefined }) => ComponentChildren
}

export const sidebarItems: SidebarItem[][] = [
  [
    { name: 'Inicio', path: '/', Icon: IconHome },
    { name: 'Explorar', path: '/explore', Icon: IconExplore },
    { name: 'Shorts', path: '/shorts', Icon: IconShorts },
    { name: 'Modo TV', path: '/tv', Icon: IconTV }
  ],
  [
    { name: 'Historial', path: '/you/history', Icon: IconHistory },
    { name: 'Ver luego', path: '/you/watch_later', Icon: IconWatchLater },
    { name: 'Gustados', path: '/you/liked_videos', Icon: IconLikedVideos },
    { name: 'Playlists', path: '/you/playlists', type: 'expand', Icon: IconPlaylists }
  ],
  [
    { name: 'Colecciones', path: '/you/collections', type: 'expand', Icon: IconCollections },
    { name: 'Suscripciones', path: '/you/subscriptions', type: 'expand', Icon: IconSubscriptions }
  ]
]
