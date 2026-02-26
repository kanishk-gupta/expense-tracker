import { type FC} from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';

import type { RootState } from '../../redux/store';

const AuthenticatedRoute: FC = () => {
  const isAuthenticated = useSelector((state: RootState) => state.authentication.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/auth/signin" replace />
};
export default AuthenticatedRoute;