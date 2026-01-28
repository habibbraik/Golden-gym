import { Navigate } from 'react-router-dom';
import { useUserContext } from '../context/userContext';
import { toast } from 'react-toastify';

const PrivateRoute = ({children}) => {
  const {user}=useUserContext()
  if (user?.role!=='userpro') {
    toast.error('you must to paid for watch live')
    return (<Navigate to='/login' />);
  }
  return children
};
export default PrivateRoute;
