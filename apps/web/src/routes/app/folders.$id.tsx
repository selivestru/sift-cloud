import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/folders/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <div>Folder {id}</div>
}
