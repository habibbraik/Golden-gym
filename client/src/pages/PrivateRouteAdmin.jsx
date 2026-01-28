import { Navigate } from 'react-router-dom';
import { useUserContext } from '../context/userContext';
import { toast } from 'react-toastify';

const PrivateRouteAdmin = ({ children}) => {
  const {user}=useUserContext()
  if (user?.role!=='admin') {
    toast.error('you must be owner to access this route')
    return (<Navigate to='/login' />);
  }
  return children;
};
export default PrivateRouteAdmin;
