import { createFileRoute, Outlet } from '@tanstack/react-router';
import classes from '../layout.module.css';
import { Link } from '@tanstack/react-router';
import { Image } from '@unpic/react';
export const Route = createFileRoute('/houses')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <nav className={classes.nav}>
        <Link to={'/houses'} className={classes.link} search={{ filter: '' }}>
          <Image src="/home-logo.png" alt="logo" width={32} height={23} />
          <h1 className={classes.title}>Casas Rurales</h1>
        </Link>
        <Link to={'/houses'} search={{ filter: '' }} className={classes.link}>
          <h3>Inicio</h3>
        </Link>
      </nav>
      <div className={classes.content}>
        <Outlet />
      </div>
    </>
  );
}
