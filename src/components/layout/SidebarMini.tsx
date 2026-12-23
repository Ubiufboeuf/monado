import { sidebarItems } from '@/lib/sidebarContent'
import { Icon } from '../ui/Icon'

export function SidebarMini ({ pathname, hidden }: { pathname: string, hidden?: boolean | undefined }) {
  return (
    <aside
      id='menu-mini'
      class='fixed left-0 z-98 hidden sidebar-open:hidden sidebar-open:invisible sm:flex flex-col items-center gap-2 w-smw h-[calc(100%-56px)] px-2 overflow-y-auto scrollbar-none bg-base-dark'
      hidden={hidden}
    >
      <div class='min-h-fit w-fit h-full pb-1'>
        { sidebarItems.map((section) => (
          <section key={`menu-mini-section-${section[0].name}`} class='border-b border-neutral-700 py-3'>
            { section.map(({ name, Icon: ItemIcon, path }) => (
              <a
                key={`menu-mini-item-${name}`}
                href={path}
                title={name}
                class={`${path === pathname ? 'bg-selected font-medium' : 'hover:bg-neutral-800'} h-10 aspect-square flex flex-col rounded-lg items-center justify-center active:bg-neutral-600 active:transition-colors`}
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
