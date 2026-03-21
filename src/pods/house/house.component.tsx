'use client';
import React from 'react';
import { useRouter } from '@tanstack/react-router';
import { routeConstants } from '#core/constants';
import * as api from './api';
import * as viewModel from './house.vm';
import classes from './house.module.css';
import { mapHouseFromVmToApi } from './house.mappers';
import { Link } from '@tanstack/react-router';
import { Image } from '@unpic/react';

interface Props {
  house: viewModel.House;
}

export const House: React.FC<Props> = (props) => {
  const { house } = props;
  const router = useRouter();

  const handleBook = async () => {
    try {
      const apiHouse = mapHouseFromVmToApi({
        ...house,
        isBooked: !house.isBooked,
      });
      await api.bookHouse(apiHouse);
      router.navigate({ to: routeConstants.root });
    } catch (error) {
      console.error({ error });
    }
  };

  return (
    <>
      <div className={classes.root}>
        <h2 className={classes.name}>{house.name}</h2>
        <h2 className={classes.price}>{house.price}€/noche</h2>
        <Image
          key={house.id}
          className={classes.image}
          alt={house.name}
          src={house.image}
          width={550}
          height={400}
        />
        <ul className={classes.description}>
          <h3>Descripción</h3>
          <li>{house.description}</li>
        </ul>
        <ul className={classes.info}>
          <h3>Información</h3>
          <li>
            {house.address} , {house.city} , {house.country}
          </li>
          <li>{house.bedrooms} habitaciones</li>
          <li>{house.beds} camas</li>
          <li>{house.bathrooms} baños</li>
          <h3>Características</h3>
          {house.amenities?.map((amenity) => (
            <li key={amenity}>{amenity}</li>
          ))}
        </ul>
        <div className={classes.reviews}>
          <h3>Reseñas</h3>
          <ul className={classes.reviewContainer}>
            {house.reviews?.map((review) => (
              <li key={review.id} className={classes.reviewItem}>
                <div>
                  <span className={classes.stars}>
                    {review.rating} ⭐ - {review.date}
                  </span>
                </div>
                <div>
                  <span style={{ fontWeight: 'bold' }}>{review.author}:</span>
                  <span> {review.comment}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <button
          className={`${classes.book} ${
            house.isBooked ? classes.secondary : classes.primary
          }`}
          onClick={handleBook}
        >
          {house.isBooked ? 'Descartar reserva' : 'Reservar'}
        </button>
      </div>
    </>
  );
};
