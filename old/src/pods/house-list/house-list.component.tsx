'use client';
import React from 'react';
import classes from './house-list.module.css';
import { House } from './house-list.vm';
import { HouseItem } from './components';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Form from 'next/form';

interface Props {
  houseList: House[];
}

export const HouseList: React.FC<Props> = (props) => {
  const { houseList } = props;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentSearch = searchParams.get('q') ?? '';

  const handleSubmit = (formData: FormData) => {
    const query = formData.get('q')?.toString() ?? '';
    const params = new URLSearchParams(searchParams.toString());

    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }

    router.push(`${pathname}?${params.toString()}`);
  };
  return (
    <>
      <Form action={handleSubmit} className={classes.searchForm}>
        <input
          type="text"
          name="q"
          placeholder="Search by name or location"
          defaultValue={currentSearch}
          className={classes.searchInput}
        />
        <button type="submit" className={classes.searchButton}>
          Search
        </button>
      </Form>{' '}
      <ul className={classes.root}>
        {houseList.map((house) => (
          <li key={house.id}>
            <HouseItem house={house} />
          </li>
        ))}
      </ul>
    </>
  );
};
