import { sidebarItems } from '@/lib/sidebarContent'
import { useEffect, useRef, useState } from 'preact/hooks'
import { SidebarItem } from './SidebarItem'
import { ExpandableSidebarItem } from './ExpandableSidebarItem'

interface Props {
  pathname: string
  class?: string
}

export function Sidebar ({ pathname, class: className = '' }: Props) {
  const [isMenuFloating, setIsMenuFloating] = useState(false)
  const sidebarRef = useRef<HTMLElement>(null)

  function closeMenu () {
    if (!isMenuFloating) return
    cookieStore.set('monado-is-sidebar-open', 'false')
  }

  function handleMediaQueryChange (event: MediaQueryListEvent) {
    setIsMenuFloating(event.matches)
  }
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(width < 792px)')
    setIsMenuFloating(mediaQuery.matches)

    mediaQuery.addEventListener('change', handleMediaQueryChange)

    return () => mediaQuery.removeEventListener('change', handleMediaQueryChange)
  }, [])

  return (
    <>
      <input id='sidebar-state' type='checkbox' hidden />
      <aside
        ref={sidebarRef}
        id='sidebar'
        class={`${className} group fixed top-14 -left-sidebar sidebar-open:left-0 z-100 w-sidebar h-[calc(100dvh-56px)] bg-base-dark`}
      >
        <div class='h-full w-full max-h-full flex flex-col items-center gutter-stable px-3 pr-1 pb-2 overflow-y-scroll scrollbar-thin [scrollbar-color:gray_transparent] not-shr:[scrollbar-color:transparent_transparent]'>
          { sidebarItems.map((section) => (
            <section key={`menu-section-${section[0].name}`} class='flex flex-col w-full h-fit py-3 text-sm border-b border-neutral-700'>
              { section.map((item) => {
                const { Icon, name, type, path: link } = item
                return (type === 'expand') ? (
                  <ExpandableSidebarItem
                    key={`menu-item-${item.name}`}
                    item={item}
                    path={pathname}
                    sidebarRef={sidebarRef}
                    onClick={closeMenu}
                  />
                ) : (
                  <SidebarItem
                    key={`menu-item-${item.name}`}
                    name={name}
                    link={link}
                    path={pathname}
                    onClick={closeMenu}
                  >
                    <Icon active={link === pathname} />
                  </SidebarItem>
                )
              }) }
            </section>
          ) )}
          <section>
            <a
              href='/about_this_project'
              class='not-sidebar-open:invisible cursor-pointer text-neutral-300 hover:text-blue-500 transition-colors'
            >
              Acerca de este proyecto
            </a>
          </section>
        </div>
      </aside>
      <label
        id='hideMenu'
        role='button'
        htmlFor='sidebar-state'
        class='fixed left-0 top-0 z-9 w-full h-dvh pointer-events-none bg-transparent backdrop-blur-xs opacity-0 sidebar-open:not-ml:pointer-events-auto sidebar-open:not-ml:bg-black/40 sidebar-open:not-ml:opacity-100'
      />
    </>
  )
}
