import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/houses/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/house-list/$id"!</div>
}
