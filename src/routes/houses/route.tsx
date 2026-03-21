import { createFileRoute, Outlet } from '@tanstack/react-router';
// import './material-icons.css';
import { routeConstants } from '#core/constants';
import { Link } from '@tanstack/react-router';
import classes from '../layout.module.css';

export const Route = createFileRoute('/houses')({
  component: RouteComponent,
});

interface Props {
  children: React.ReactNode;
}
function RouteComponent(props: Props) {
  const { children } = props;

  return (
    <>
      <html lang="en">
        <body>
          <nav className={classes.nav}>
            <Link to={routeConstants.houseList} className={classes.link}>
              <img src="/home-logo.png" alt="logo" width="32" height="23" />
              <h1 className={classes.title}>Casas Rurales</h1>
            </Link>
            <Link to={routeConstants.houseList} className={classes.link}>
              <h3>Inicio</h3>
            </Link>
          </nav>
          <main className={classes.main}>{children}</main>
        </body>
      </html>
      <Outlet />
    </>
  );
}
