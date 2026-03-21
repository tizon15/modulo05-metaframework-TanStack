import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/houses/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/house/"!</div>
}
