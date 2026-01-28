  import React, { useReducer, useContext, useEffect, useState } from 'react';
  import {FETCH_SUCCESS,FETCH_ERROR,FETCH_USERS_ERROR,FETCH_USERS_SUCCESS,LOGOUT} from '../actions'
  import customFetch from '../utils/customFetch';
  import {userReducer} from '../reducers/user_reducer'
  import { toast } from 'react-toastify';
  import { redirect } from 'react-router-dom';

  const UserContext = React.createContext();

  const initialState = {
    user: null,
    users:[],
    loading: true,
    error: null,
  };

  export const UserProvider = ({ children }) => {
      const [state, dispatch] = useReducer(userReducer, initialState);

      const fetchUser = async () => {
        try {
          const response = await customFetch.get('/users/showMe');
          const { data } = response;
          const { user } = data;
          dispatch({ type: FETCH_SUCCESS, payload: user });
        } catch (error) {
          redirect('/')
          dispatch({ type: FETCH_ERROR, payload: error });
          dispatch({ type: FETCH_USERS_ERROR, payload: error });
        }
      };
      const clearUser = () => {
        dispatch({ type: LOGOUT });
      };


      const fetchUsers = async () => {
        try {
          const response = await customFetch.get('/users');
          const { data } = response;
          const{ users }=data
          dispatch({ type: FETCH_USERS_SUCCESS, payload: users });
        } catch (error) {
          toast.error(error?.response?.data?.msg);
          redirect('/')
          dispatch({ type: FETCH_USERS_ERROR, payload: error });
        }
      };

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  };

    return (
      <UserContext.Provider value={{ ...state,capitalizeFirstLetter,fetchUsers,fetchUser,clearUser }}>
        {children}
      </UserContext.Provider>
    );
  };

  // Custom hook to use the UserContext
  export const useUserContext = () => {
    return useContext(UserContext);
  };
