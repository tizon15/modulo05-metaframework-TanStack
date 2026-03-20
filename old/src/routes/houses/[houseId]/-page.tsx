import { api, House, mapHouseFromApiToVm } from '#pods/house';
import { Metadata } from 'next';

export const generateMetadata = async (props: {
  params: { houseId: string };
}): Promise<Metadata> => {
  const { houseId } = await props.params;
  const house = await api.getHouse(houseId);
  return {
    title: `Casas Rural -  ${house.name}`,
  };
};
interface Props {
  params: { houseId: string };
}
const HousePage = async (props: Props) => {
  const params = await props.params;
  const house = await api.getHouse(params.houseId);

  return <House key={house.id} house={mapHouseFromApiToVm(house)} />;
};

export default HousePage;
