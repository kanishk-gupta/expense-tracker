import { type FC} from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';

import type { RootState } from '../../redux/store';

const UnauthenticatedRoute: FC = () => {
  const isAuthenticated = useSelector((state: RootState) => state.authentication.isAuthenticated);
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
};
export default UnauthenticatedRoute;