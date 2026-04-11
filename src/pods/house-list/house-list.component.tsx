'use client';
import React from 'react';
import classes from './house-list.module.css';
import { House } from './house-list.vm';
import { HouseItem } from './components';
import { useNavigate, useSearch } from '@tanstack/react-router';

interface Props {
  houseList: House[];
}

export const HouseList: React.FC<Props> = (props) => {
  const { houseList } = props;
  const navigate = useNavigate({ from: '/houses' });
  const { filter } = useSearch({ from: '/houses/' });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('filter')?.toString() ?? '';

    navigate({
      search: (prev) => ({ ...prev, filter: query }),
    });
  };

  const filteredList = houseList.filter((house) =>
    house.name.toLowerCase().includes(filter.toLowerCase())
  );
  return (
    <>
      <form onSubmit={handleSubmit} className={classes.searchForm}>
        <input
          type="text"
          name="filter"
          placeholder="Search by name"
          defaultValue={filter}
          className={classes.searchInput}
        />
        <button type="submit" className={classes.searchButton}>
          Search
        </button>
      </form>
      <ul className={classes.root}>
        {filteredList.map((house) => (
          <li key={house.id}>
            <HouseItem house={house} />
          </li>
        ))}
      </ul>
    </>
  );
};
