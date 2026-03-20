'use client';
import { routeConstants } from '#core/constants';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import classes from './layout.module.css';
import './material-icons.css';

interface Props {
  children: React.ReactNode;
}

const RootLayout = (props: Props) => {
  const { children } = props;

  return (
    <>
      <html lang="en">
        <body>
          <nav className={classes.nav}>
            <Link href={routeConstants.root} className={classes.link}>
              <Image src="/home-logo.png" alt="logo" width="32" height="23" />
              <h1 className={classes.title}>Casas Rurales</h1>
            </Link>
            <Link href={routeConstants.root} className={classes.link}>
              <h3>Inicio</h3>
            </Link>
          </nav>
          <main className={classes.main}>{children}</main>
        </body>
      </html>
    </>
  );
};

export default RootLayout;
