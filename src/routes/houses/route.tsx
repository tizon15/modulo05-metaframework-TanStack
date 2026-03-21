import { createFileRoute, Outlet } from '@tanstack/react-router';
// import './material-icons.css';
import { routeConstants } from '#core/constants';
import { Link } from '@tanstack/react-router';
import classes from '../layout.module.css';
import { Image } from '@unpic/react';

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
      <Outlet />
    </>
  );
}
