import {Link} from 'react-router-dom'
import Logo2 from './Logo2'
import NavLinks1 from './NavLinks1'
import { CartButtons } from '../components'
const Navbar2 = () => {
  return (
  
            <nav className='fixed top-0 z-[99]  w-full  bg-transpaent   max-w-full lg:w-full border-b-[1.5px] border-[#bbbcc7]  backdrop-blur-[12px] h-[5.8rem]  border-opacity-20'>
       <div className="mx-auto lg:max-w-[120rem] px-8 flex justify-between items-center h-full">
      <Logo2/>
      <NavLinks1/>
      <div>
    <CartButtons/>

    </div>
      <Link to="/live" className="bg-transparant font-custom border-2 border-[#47ebeb] text-[#47ebeb] px-5 py-2 rounded-full">
      Start Free Trial
    </Link>
      </div>
    </nav>
  )
}

export default Navbar2
