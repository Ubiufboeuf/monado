interface Props {
  error: Error | undefined
}

export function HomeError ({ error }: Props) {
  let title = 'Hubo un error consiguiendo los videos'

  if (!error) title = 'No se encontraron videos para listar'
  else if (
    error.message === 'No se pudo conectar con el servidor' ||
    error.message === 'Failed to fetch'
  ) title = 'No se pudo conectar con el servidor'

  return (
    <div class='h-full w-full flex items-center justify-center flex-col gap-4 px-4'>
      <h1 class='text-2xl font-bold text-center'>{title}</h1>
      <p class='w-md max-w-full text-pretty text-center'>
        Si recargar la página no soluciona el error ponte en contacto con el
        <a href='/' class='text-blue-400'> soporte técnico </a>
        para solucionar el problema.
      </p>
    </div>
  )
}
