export function VideoListCardFallback ({ class: className }: { class?: string }) {
  return (
    <article class={`${className ?? ''} h-24 sm:h-36 lg:h-32 w-full flex gap-2`}>
      <section class='h-full aspect-video bg-neutral-700 rounded-xl' />

      <div class='flex-1 pt-0.5'>
        <div class='w-9/10 h-6 bg-neutral-700 rounded mb-3' />
        <div class='w-4/10 h-2 bg-neutral-700 rounded mb-1.5' />
        <div class='w-6/10 h-2 bg-neutral-700 rounded' />
      </div>
    </article>
  )
}
