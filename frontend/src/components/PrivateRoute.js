import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = (props) => {
  const {Component} = props
  const isAuthenticated = useSelector(state => state.auth.user);
  return isAuthenticated ? (
    <Component/>
  ) : (
    <Navigate to="/login" replace />
  );
};

export default PrivateRoute;
