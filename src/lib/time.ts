export function debounce<T, A extends unknown[]> (func: (this: T, ...args: A) => unknown, timeout: number) {
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  function cancel () {
    clearTimeout(timeoutId)
    timeoutId = undefined
  }

  function debounced (this: T, ...args: A) {
    cancel()

    timeoutId = setTimeout(() => {
      timeoutId = undefined
      func.apply(this, args)
    }, timeout)
  }

  debounced.cancel = cancel

  return debounced
}
