/* eslint-disable react/prop-types */
import type { ComponentChildren } from 'preact'
import { Icon } from '../ui/Icon'
import { IconCollections, IconExplore, IconHistory, IconHome, IconLikedVideos, IconPlaylists, IconShorts, IconSubscriptions, IconTV, IconWatchLater } from '../ui/Icons'

export type ItemAside = {
  name: string
  path: string
  type?: string
  Icon: ({ active }: { active?: boolean | undefined }) => ComponentChildren
}

export const itemsAside: ItemAside[][] = [
  [
    { name: 'Inicio', path: '/', Icon: ({ active = false }) => <IconHome active={active} /> },
    { name: 'Explorar', path: '/explore', Icon: ({ active = false }) => <IconExplore active={active} /> },
    { name: 'Shorts', path: '/shorts', Icon: ({ active = false }) => <IconShorts active={active} /> },
    { name: 'Modo TV', path: '/tv', Icon: ({ active = false }) => <IconTV active={active} /> }
  ],
  [
    { name: 'Historial', path: '/you/history', Icon: ({ active = false }) => <IconHistory active={active} /> },
    { name: 'Ver luego', path: '/you/watch_later', Icon: ({ active = false }) => <IconWatchLater active={active} /> },
    { name: 'Gustados', path: '/you/liked_videos', Icon: ({ active = false }) => <IconLikedVideos active={active} /> },
    { name: 'Playlists', path: '/you/playlists', type: 'expand', Icon: ({ active = false }) => <IconPlaylists active={active} /> }
  ],
  [
    { name: 'Colecciones', path: '/you/collections', type: 'expand', Icon: ({ active = false }) => <IconCollections active={active} /> },
    { name: 'Suscripciones', path: '/you/subscriptions', type: 'expand', Icon: ({ active = false }) => <IconSubscriptions active={active} /> }
  ]
]

export function SidebarMini ({ pathname, hidden }: { pathname: string, hidden?: boolean | undefined }) {
  return (
    <aside
      id='menu-mini'
      class='fixed left-0 z-98 hidden sidebar-open:hidden sidebar-open:invisible sm:flex flex-col items-center gap-2 w-smw h-[calc(100%-56px)] px-2 overflow-y-auto scrollbar-none bg-base-dark'
      hidden={hidden}
    >
      <div class='min-h-fit w-fit h-full pb-1'>
        { itemsAside.map((section) => (
          <section key={`menu-mini-section-${section[0].name}`} class='border-b border-neutral-700 py-3'>
            { section.map(({ name, Icon: ItemIcon, path }) => (
              <a
                key={`menu-mini-item-${name}`}
                href={path}
                title={name}
                class={`${path === pathname ? 'actualPathMini bg-selected font-medium' : 'hover:bg-neutral-800'} h-10 aspect-square flex flex-col rounded-lg items-center justify-center active:bg-neutral-600 active:transition-colors`}
              >
                <Icon class='aspect-square'>
                  <ItemIcon active={path === pathname} />
                </Icon>
              </a>
            )) }
          </section>
        )) }
      </div>
    </aside>
  )
}
