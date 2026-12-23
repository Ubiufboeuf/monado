import type { ComponentChildren } from 'preact'

interface Props {
  name: string,
  link: string,
  path: string,
  onClick?: () => void,
  children: ComponentChildren
}

export const SidebarItem = ({ name, link, path, onClick, children }: Props) => {  
  return (
    <a
      href={link}
      onClick={onClick}
      class={`${link === path ? 'bg-selected font-medium' : 'shr:bg-neutral-800'} not-sidebar-open:invisible flex flex-1 items-center gap-4 h-10 min-h-10 px-2 mx-1 rounded-lg cursor-pointer active:bg-neutral-600 active:transition-colors`}
    >
      <div class='h-6 aspect-square'>
        {children}
      </div>
      <span class='text-sm text-nowrap text-ellipsis'>{name}</span>
    </a>
  )
}
