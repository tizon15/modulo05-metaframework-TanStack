import { routeConstants } from '#core/constants';
import { Link } from '@tanstack/react-router';
import React from 'react';
import { House } from '../house-list.vm';
import classes from './house-item.module.css';
import '#routes/material-icons.css';

interface Props {
  house: House;
}

export const HouseItem: React.FC<Props> = (props) => {
  const { house } = props;
  return (
    <Link
      to={routeConstants.house(house.id.toString())}
      className={classes.root}
    >
      <h2 className={classes.title}>
        {house.isBooked ? (
          <span className="material-icon" style={{ color: '#d32f2f' }}>
            cancel
          </span>
        ) : (
          <span className="material-icon" style={{ color: '#2e7d32' }}>
            check_circle
          </span>
        )}
        <span>{house.name}</span>
      </h2>
      <img
        className={classes.image}
        src={house.image}
        alt={house.name}
        height={200}
        width={350}
      />
    </Link>
  );
};
