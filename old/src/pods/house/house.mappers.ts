import { ENV } from '#core/constants';
import * as apiModel from './api';
import * as viewModel from './house.vm';

export const mapHouseFromApiToVm = (house: apiModel.House): viewModel.House =>
  Boolean(house)
    ? {
        id: house.id,
        name: house.name,
        image: `${ENV.BASE_PICTURES_URL}${house.image}`,
        amenities: house.amenities,
        isBooked: house.isBooked,
        description: house.description,
        address: house.address,
        city: house.city,
        country: house.country,
        bedrooms: house.bedrooms,
        beds: house.beds,
        bathrooms: house.bathrooms,
        price: house.price,
        reviews: house.reviews,
      }
    : viewModel.createEmptyHouse();

export const mapHouseFromVmToApi = (
  house: viewModel.House
): apiModel.House => ({
  id: house.id,
  name: house.name,
  image: house.image.split(ENV.BASE_PICTURES_URL)[1],
  amenities: house.amenities,
  isBooked: house.isBooked,
  description: house.description,
  address: house.address,
  city: house.city,
  country: house.country,
  bedrooms: house.bedrooms,
  beds: house.beds,
  bathrooms: house.bathrooms,
  price: house.price,
  reviews: house.reviews,
});
