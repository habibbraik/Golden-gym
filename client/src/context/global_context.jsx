/* eslint-disable react/prop-types */
import { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModal2Open, setIsModal2Open] = useState(false);
  const [isModal3Open, setIsModal3Open] = useState(false);
  const [isModal4Open, setIsModal4Open] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(true);
  const [isBlue,setIsBlue]=useState(false)
  const [state,setState]=useState(true)


  const invers = () =>{
    setState(!state)
  }
  const openSidebar = () => {
    setIsSidebarOpen(true);
  };
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const openModal2 = () => {
    setIsModal2Open(true);
  };
  const closeModal2 = () => {
    setIsModal2Open(false);
  };
  const openModal3 = () => {
    setIsModal3Open(true);
  };
  const closeModal3 = () => {
    setIsModal3Open(false);
  };
  const openModal4 = () => {
    setIsModal4Open(true);
  };
  const closeModal4 = () => {
    setIsModal4Open(false);
  };

  return (
    <AppContext.Provider
      value={{
        isSidebarOpen,
        isModalOpen,
        isModal2Open,
        isModal3Open,
        isModal4Open,
        openSidebar,
        openModal,
        openModal2,
        openModal3,
        openModal4,
        closeSidebar,
        closeModal,
        closeModal2,
        closeModal3,
        closeModal4,
        isRegisterOpen, 
        setIsRegisterOpen,
        isBlue,
        setIsBlue,
        invers,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext=()=>{
  return useContext(AppContext)
}