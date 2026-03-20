import { Metadata } from 'next';
import { api } from '#pods/house-list';
import { mapHouseListFromApiToVm } from '#pods/house-list';
import { HouseList } from '#pods/house-list/house-list.component';

interface Props {
  searchParams: {
    q?: string;
  };
}
export const metadata: Metadata = {
  title: 'Casas Rurales',
};

const RootPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const search = params.q ?? '';

  const houseList = await api.getHouseList({
    cache: 'no-store',
    search,
  });

  return <HouseList houseList={mapHouseListFromApiToVm(houseList)} />;
};

export default RootPage;
