import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface ProtectedRouteProps {
  children: JSX.Element;
  /** If set, only these user types may access the route. */
  allow?: Array<'tenant' | 'landlord' | 'service'>;
}

export default function ProtectedRoute({ children, allow }: ProtectedRouteProps) {
  const user = useAuthStore((s) => s.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (allow && !allow.includes(user.userType)) {
    return <Navigate to="/listings" replace />;
  }
  return children;
}
