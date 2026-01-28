import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useUserContext } from '../context/userContext'; // Adjust this import as per your context setup
import {toast} from 'react-toastify'
import Loading3 from './Loading3';

const PrivateRoutees = ({ children }) => {
  const { user, fetchUser } = useUserContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      if (!user) {
        try {
          await fetchUser();
        } catch (error) {
          console.error('Error fetching user:', error);
          // Handle error fetching user (e.g., redirect to login page)
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    checkUser();
  }, [user, fetchUser]);

  if (loading) {
    return <Loading3/>; // Optionally show a loading indicator
  }

  if (!user) {
    toast.error('you must be login')
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateRoutees;
