import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    throw redirect({ to: '/houses' });
  },
  // component: RouteComponent,
});

/* function RouteComponent() {
  return <Outlet />;
} */
