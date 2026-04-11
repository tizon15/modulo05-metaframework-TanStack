import { ENV } from '#core/constants';
import { createServerFn } from '@tanstack/react-start';
import { House } from './house-list.api-model';
const baseUrl = `${ENV.BASE_API_URL}/houses`;

export const getHouseList = createServerFn().handler(
  async (): Promise<House[]> => await fetch(baseUrl).then((res) => res.json())
);
