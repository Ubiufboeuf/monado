interface Props {
  error: Error | undefined
}

export function SearchError ({ error }: Props) {
  let title = 'Hubo un error consiguiendo los resultados'
  let description = 'Prueba a recargar la página'

  if (!error) {
    title = 'No se encontraron resultados para la búsqueda'
    description = 'Prueba con otros términos de búsqueda'
  } else if (
    error.message === 'No se pudo conectar con el servidor' ||
    error.message === 'Failed to fetch'
  ) {
    title = 'No se pudo conectar con el servidor'
    description = 'Comprueba la conexión e inténtalo de nuevo'
  } else if (error.message === 'Respuesta de búsqueda inválida') {
    title = 'El servidor devolvió una respuesta inválida'
  }

  return (
    <section class='h-full w-full flex flex-col items-center justify-center'>
      <h1 class='text-center text-neutral-300 font-semibold text-lg'>
        {title}
      </h1>
      <span class='text-center text-neutral-400'>
        {description}
      </span>
    </section>
  )
}
