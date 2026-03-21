import * as React from 'react';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { routeConstants } from '#core/constants';
import { Link } from '@tanstack/react-router';
import classes from './layout.module.css';
import { Image } from '@unpic/react';

export const Route = createRootRoute({
  component: RootComponent,
});
interface Props {
  children: React.ReactNode;
}
function RootComponent(props: Props) {
  const { children } = props;
  return (
    <React.Fragment>
      <nav className={classes.nav}>
        <Link to={routeConstants.houseList} className={classes.link}>
          <Image src="/home-logo.png" alt="logo" width={32} height={23} />
          <h1 className={classes.title}>Casas Rurales</h1>
        </Link>
        <Link to={routeConstants.houseList} className={classes.link}>
          <h3>Inicio</h3>
        </Link>
      </nav>
      <main className={classes.main}>{children}</main>
      <Outlet />
      <TanStackRouterDevtools />
    </React.Fragment>
  );
}
