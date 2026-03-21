import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  /**
   * Redirects to the houses list page with an empty filter
   */
  beforeLoad: () => {
    throw redirect({ to: '/houses', search: { filter: '' } });
  },
});
