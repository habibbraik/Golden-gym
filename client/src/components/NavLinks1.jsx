import { Link } from 'react-router-dom'
import  { linksNavbar }  from '../utils/links'
import { useUserContext } from '../context/userContext'
const NavLinks1= () => {
  const{user}=useUserContext()
  return (
    <>
    <ul className="hidden   md:flex items-center justify-between ">
    {linksNavbar.map((link)=>{
      const {text,path}=link
      return(

        <Link to={path} key={text} className='text-sm lg:text-base select-none flex-shrink-[0] font-custom font-[500] px-4 lg:px-6 text-[#c1c2d9]' end="true">
        {text}
      </Link>

        )

    })}
  {user ?<Link to='checkout'   className=' text-sm lg:text-base select-none  font-custom font-[500] px-4 lg:px-6 text-[#c1c2d9] '>Checkout</Link>:null}
  {user?.role==='userpro'?<Link to='live2'   className='text-sm lg:text-base  select-none  font-custom font-[500] px-4 lg:px-6 text-[#c1c2d9] '>Live</Link>:null}
    </ul>

  </>
  )
}

export default NavLinks1
