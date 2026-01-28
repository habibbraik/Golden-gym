import { Navigate } from 'react-router-dom';
import { useUserContext } from '../context/userContext';
import { toast } from 'react-toastify';

const PrivateRouteCoach = ({children}) => {
  const {user}=useUserContext()
  if (user?.role!=='coache') {
    toast.error('you must be coach to access this route')
    return (<Navigate to='/login' />);
  }
  return children
};
export default PrivateRouteCoach;
