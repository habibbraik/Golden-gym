import { useEffect } from 'react'
import { Outlet , useNavigation } from 'react-router-dom'
import { useLocation } from 'react-router-dom';
import {  Navbar,Sidebar } from '../components'
import Loading from './Loading'




const HomeLayout = () => {
    const navigation=useNavigation()
    const isPageLoading= navigation.state === 'loading'
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

  return (
    <>
    <Navbar/>
    <Sidebar/>
    <div>

        <section>
      <Outlet/>
      </section>

    </div>
    </>
  )
}

export default HomeLayout
