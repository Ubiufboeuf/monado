import { Keybinds, type KeybindsProps } from '@/components/Keybinds'
import { showControlsAndScheduleHide } from '@/lib/player/playerActions'

export function PlayerBind (props: KeybindsProps) {
  function handleBind (event: KeyboardEvent) {
    showControlsAndScheduleHide()
    props.onBind?.(event)
  }

  return (
    <Keybinds {...props} render={props.render ?? false} onBind={handleBind} />
  )
}
