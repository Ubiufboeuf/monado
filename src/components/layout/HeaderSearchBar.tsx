import { SearchBar } from '../ui/search/SearchBar'

interface Props {
  query?: string
}

export function HeaderSearchBar ({ query }: Props) {
  return (
    <section class='hidden md:flex flex-1 items-center justify-center gap-4 h-full w-full min-w-fit max-w-full overflow-hidden p-2'>
      <SearchBar
        id='header-search-bar'
        search={query}
        class='max-w-xl'
      />
    </section>
  )
}
