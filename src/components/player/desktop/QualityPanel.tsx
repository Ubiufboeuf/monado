import { Icon } from '@/components/ui/Icon'
import { IconCheck } from '@/components/ui/Icons'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { useEffect, useRef, useState, type Dispatch, type StateUpdater } from 'preact/hooks'

interface Props {
  isOpen: boolean
  setIsOpen: Dispatch<StateUpdater<boolean>>
}

type Format = number | 'audio'

export function QualityPanel ({ isOpen }: Props) {
  const player = usePlayerStore((state) => state.player)
  const [formats, setFormats] = useState<Format[]>([])
  const [currentQuality, setCurrentQuality] = useState<Format>()
  const lastUri = useRef<string | null>(null)
  const changing = useRef(false)

  function updateQualities () {
    if (!player) return

    const uri = player.getAssetUri()
    const media = player.getMediaElement()
    if (!uri || !media) return

    const tracks = player.getVideoTracks()
    const audioOnly = player.isAudioOnly()
    if (!audioOnly && !tracks.length) return

    // Al cargar solo audio, Shaka deja de listar las resoluciones del vídeo.
    if (!audioOnly || lastUri.current !== uri) {
      const heights = tracks
        .map((track) => track.height)
        .filter((height): height is number => height != null && height > 0)

      const formats: Format[] = [...new Set(heights)].sort((a, b) => b - a)
      if (audioOnly || player.getAudioTracks().length) formats.push('audio')

      lastUri.current = uri
      setFormats(formats)
    }

    const active = tracks.find((track) => track.active)
    setCurrentQuality(audioOnly ? 'audio' : active?.height ?? undefined)
    media.style.opacity = audioOnly ? '0' : ''
  }

  async function changeResolution (format: Format) {
    if (!player || changing.current) return

    const uri = player.getAssetUri()
    const media = player.getMediaElement()
    if (!uri || !media) return

    const audioOnly = format === 'audio'
    const reload = audioOnly !== player.isAudioOnly()
    const paused = media.paused

    changing.current = true

    try {
      if (reload) {
        const time = media.currentTime
        player.configure('manifest.disableVideo', audioOnly)

        try {
          await player.load(uri, time)
        } finally {
          // El siguiente MPD debe volver a cargar sus pistas de vídeo.
          if (audioOnly) player.configure('manifest.disableVideo', false)
        }

        if (player.getAssetUri() !== uri) return
        if (paused) media.pause()
      }

      if (format !== 'audio') {
        const track = player.getVideoTracks().find((track) => track.height === format)

        if (track) {
          player.configure('abr.enabled', false)
          if (!track.active) player.selectVideoTrack(track, true)
        }
      }

      updateQualities()
      if (reload && !paused) await media.play()
    } catch (err) {
      console.error('Error cambiando la resolución:', err)
    } finally {
      changing.current = false
    }
  }

  useEffect(() => {
    if (!player) return

    const events = ['loaded', 'trackschanged', 'variantchanged', 'adaptation']
    updateQualities()

    for (const event of events) player.addEventListener(event, updateQualities)

    return () => {
      for (const event of events) player.removeEventListener(event, updateQualities)
    }
  }, [player])

  return (
    <div id='quality-panel' class='absolute z-3 right-3 bottom-18 flex flex-col pb-2 h-fit w-52 rounded-lg overflow-hidden bg-base-dark' hidden={!isOpen}>
      <div class='flex items-center gap-4 p-3 px-4 border-b border-b-neutral-600/60 uppercase tracking-wider mb-2'>
        <span class='text-neutral-400 text-xs'>Resoluciones</span>
      </div>
      {formats.map((format) => (
        <button
          key={format}
          class='w-full h-fit flex justify-start items-center gap-4 p-2 px-4 transition-colors shr:bg-neutral-800 cursor-pointer'
          onClick={() => changeResolution(format)}
        >
          <div class='size-6'>
            <Icon hidden={format !== currentQuality}>
              <IconCheck />
            </Icon>
          </div>
          <span class='font-semibold'>{format === 'audio' ? 'Audio' : `${format}p`}</span>
        </button>
      ))}
    </div>
  )
}
