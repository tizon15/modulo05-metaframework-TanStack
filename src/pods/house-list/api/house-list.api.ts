import { ENV } from '#core/constants';
import { GetHouseListOptions, House } from './house-list.api-model';

const baseUrl = `${ENV.BASE_API_URL}/houses`;

export const getHouseList = async (
  options?: GetHouseListOptions
): Promise<House[]> => {
  const cache = options?.cache ?? 'no-store';
  const search = options?.search ?? '';
  const url = new URL(baseUrl);

  if (search) {
    url.searchParams.set('q', search);
  }

  const response = await fetch(url.toString(), { cache });

  if (!response.ok) {
    throw new Error('Error fetching house list');
  }

  return response.json();
};
