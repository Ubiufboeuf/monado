interface Props {
  error: Error | undefined
}

export function RecomendationsError ({ error }: Props) {
  let title = 'Hubo un error consiguiendo las recomendaciones'

  if (!error) title = 'No se encontraron recomendaciones'
  else if (
    error.message === 'No se pudo conectar con el servidor' ||
    error.message === 'Failed to fetch'
  ) title = 'No se pudo conectar con el servidor'

  return (
    <section class='h-full w-full flex flex-col items-center justify-center'>
      <h1 class='text-center text-neutral-300 font-semibold text-lg'>{title}</h1>
      <span class='text-center text-neutral-400'>Prueba a recargar la página</span>
    </section>
  )
}
