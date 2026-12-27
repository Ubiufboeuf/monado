import type { TargetedEvent } from 'preact'
import { useEffect, useRef } from 'preact/compat'
import { Icon } from '../Icon'
import { IconCross, IconMicrophone, IconSearch } from '../Icons'

interface Props {
  id: string
  search?: string
  class?: string
}

export function SearchBar ({ id, search, class: className = '' }: Props) {
  const initialValue = decodeURIComponent(search ?? '')
  
  const inputRef = useRef<HTMLInputElement>(null)
  const clearInputRef = useRef<HTMLButtonElement>(null)

  function handleSearchInput (event: TargetedEvent<HTMLInputElement>) {
    const input = event.currentTarget
    if (!input) return

    updateSearch(input.value)
  }

  function updateSearch (newValue: string = '') {
    const search = newValue
    checkCrossButtonVisibility(search)
  }

  function checkCrossButtonVisibility (value: string) {
    const clearInputButton = clearInputRef.current
    if (!clearInputButton) return
    
    const search = new URLSearchParams(location.href).get('search')
    clearInputButton.hidden = !(value || search)
  }

  function searchResults () {
    const query = inputRef.current?.value
    if (!query || !query.trim()) return
    
    location.href = `/search?q=${encodeURIComponent(query)}`
  }

  function resetSearch () {
    if (!inputRef.current) return
    
    inputRef.current.value = ''
    inputRef.current.focus()
    checkCrossButtonVisibility('')
  }

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search)
    const search = searchParams.get('search')
    if (search?.trim() === '' || search == null) return
    
    updateSearch(search)
  }, [])

  return (
    <section class={`${className} hidden md:flex flex-1 items-center justify-center gap-4 h-full w-full min-w-fit max-w-full`}>
      <div class='relative flex h-10 w-full max-w-xl'>
        <section
          id='search-bar-container'
          class='relative flex items-center justify-between h-full max-w-full w-full rounded-full border align-middle cursor-text focus:outline-0 transition-colors border-neutral-700/70 bg-base-dark text-white focus-within:border-focus hover:not-focus-within:border-neutral-600'
        >
          <div class='flex items-center justify-center h-full aspect-[1.4/1]'>
            <Icon class='size-6 text-white/50'>
              <IconSearch />
            </Icon>
          </div>
          <input
            ref={inputRef}
            id={id}
            placeholder='Buscar'
            defaultValue={initialValue}
            autoComplete='off'
            class='h-full w-full max-w-full px-1 bg-transparent focus:outline-0 placeholder:text-neutral-500 placeholder:select-none'
            onInput={handleSearchInput}
            onKeyDown={e => e.key === 'Enter' && searchResults()}
          />
          <button
            ref={clearInputRef}
            id='clear-input-btn'
            class='flex items-center justify-center h-full rounded-full aspect-square cursor-pointer transition-colors hover:bg-neutral-700/70'
            onClick={resetSearch}
            hidden
          >
            <Icon class='size-6 text-white/50'>
              <IconCross />
            </Icon>
          </button>
          <button
            id='search-by-voice'
            class='flex items-center justify-center h-full rounded-full aspect-[1.4/1] cursor-pointer transition-colors hover:bg-neutral-700/70'
          >
            <Icon class='size-6 text-white/50'>
              <IconMicrophone />
            </Icon>
          </button>
        </section>
      </div>
    </section>
  )
}
