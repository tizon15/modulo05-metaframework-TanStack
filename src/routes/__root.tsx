import {
  createRootRoute,
  HeadContent,
  Link,
  Scripts,
} from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Image } from '@unpic/react';
import normalizeCss from 'normalize.css?url';
import * as React from 'react';
import classes from './layout.module.css';
import materialIcons from './material-icons.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1.0',
      },
      { title: 'Casas Rurales' },
    ],
    links: [
      {
        rel: 'icon',
        type: 'image/png',
        href: '/home-logo.png',
      },
      {
        rel: 'stylesheet',
        href: materialIcons,
      },

      { rel: 'stylesheet', href: normalizeCss },
    ],
  }),
  shellComponent: RootComponent,
  notFoundComponent: () => (
    <div>
      <h2>404 - Página no encontrada</h2>
      <Link to="/houses">Volver al inicio</Link>
    </div>
  ),
});
interface Props {
  children: React.ReactNode;
}
function RootComponent(props: Props) {
  const { children } = props;
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <nav className={classes.nav}>
          <Link to={'/houses'} className={classes.link}>
            <Image src="/home-logo.png" alt="logo" width={32} height={23} />
            <h1 className={classes.title}>Casas Rurales</h1>
          </Link>
          <Link to={'/houses'} className={classes.link}>
            <h3>Inicio</h3>
          </Link>
        </nav>
        <main className={classes.main}>{children}</main>
        <TanStackRouterDevtools />
        <Scripts />
      </body>
    </html>
  );
}
