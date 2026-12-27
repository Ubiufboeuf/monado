import { usePlayerStore } from '@/stores/usePlayerStore'
import type Shaka from 'shaka-player'

export async function destroyPlayer (player: Shaka.Player | undefined) {
  return player?.destroy()
}

export function createPlayer (shaka: typeof Shaka) {
  shaka.polyfill.installAll()

  if (!shaka.Player.isBrowserSupported()) {
    throw new Error('Navegador no compatible')
  }

  return new shaka.Player()
}

export async function initPlayer (player: Shaka.Player, element: HTMLVideoElement) {
  player.attach(element)

  usePlayerStore.setState({
    player,
    element
  })
}
