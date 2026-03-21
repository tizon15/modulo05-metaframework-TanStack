import { api, HouseList, mapHouseListFromApiToVm } from '#pods/house-list';
import { createFileRoute } from '@tanstack/react-router';
//TODO:
/* interface Props {
  searchParams: {
    q?: string;
  };
} */
export const Route = createFileRoute('/houses/')({
  validateSearch: (search: Record<string, unknown>) => ({
    filter: (search.filter as string) ?? '',
  }),
  loader: () => api.getHouseList(),
  component: RouteComponent,
});

function RouteComponent() {
  const houseList = Route.useLoaderData();
  return <HouseList houseList={mapHouseListFromApiToVm(houseList)} />;
}
