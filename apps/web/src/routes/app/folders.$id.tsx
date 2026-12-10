import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/folders/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/app/folders"!</div>
}
