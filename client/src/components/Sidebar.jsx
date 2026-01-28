import { Link } from "react-router-dom";
import { Logo } from "../components";
import Logo2 from "./Logo2";
import { FaTimes } from "react-icons/fa";
import { linksNavbar } from "../utils/links";
import styled from "styled-components";
import { IoClose } from "react-icons/io5";
import CartButtons from "./CartButtons";
// import { useUserContext } from '../context/user_context'
import { useGlobalContext } from "../context/global_context";

const Sidebar = () => {
  const { isSidebarOpen, closeSidebar,isBlue   } = useGlobalContext();
  //   const { myUser } = useUserContext()
  return (
    <div>    <SidebarContainer>
      <aside
        className={`${isSidebarOpen ? "sidebar show-sidebar " : "sidebar"}`}
      >
        <div className=" h-full bg-transparent backdrop-blur-[12px] overflow-hidden ">
          <div className="sidebar-header bg-[#040404] border-b-[1.5px] backdrop-blur-[12px] border-opacity-25 border-[#bbbcc7]">
          {isBlue ?  <Logo2 className="h-[40px] w-[40px] " />:<Logo className='h-[40px] w-[40px]' />}
            <button className="close-btn " onClick={closeSidebar}>
            <IoClose  className="text-[#fcfcfc]"/>
            </button>
          </div>
<div className="flex  h-full">
  <div className=" flex flex-col ">
          <ul className=" flex flex-col  gap-y-4 px-6 py-12 ">
            {linksNavbar.map(({ id, text, path }) => {
              return (
                <li className=" text-[#C1C2D9] font-[400] flex  " key={id}>
                  <Link to={path} onClick={closeSidebar}>
                   <h2 className="text-[1.4rem] font-custom"> {text}</h2>
                  </Link>
                </li>
              );
            })}
            {/* {myUser && (
            <li>
              <Link to='/checkout' onClick={closeSidebar}>
                checkout
              </Link>
            </li>
          )} */}
          </ul>

          <div className="flex items-center px-6  lg:items-center pt-4 lg:pt-0 lg:flex-row gap-x-4  gap-y-2">
      <a className="inline-flex items-center justify-center relative whitespace-nowrap  h-10  w-fit" href="">
            <p className=" py-2 px-6 lg:px-5 text-base  lg:py-3 bg-[#BDBDF41A]  hover:bg-[#E4E4FF66] lg:text-sm font-semibold font-custom   bg-border-[#D1D1FB33] border border-solid border-[#BDBDF41A] border-opacity-25  text-[#252736] bg-[#fcfcfc] rounded-full   transition duration-300 ease-in-out">Start Free Trial</p>

          </a>

        <a className="inline-flex item-center justify-center relative  whitespace-nowrap   py-2 md:py-2 w-fit" href="">
            <span className=" py-2 px-8 flex lg:px-5  text-base   lg:py-3 bg-[rgba(157,157,255,.05)]  hover:bg-[#BDBDF41A]  sm:py-3 lg:text-sm font-semibold font-custom justify-between bg-border-[#D1D1FB33] border border-solid border-[#4f5167] items-center  text-[#f5f5f8] rounded-full   transition duration-300 ease-in-out">Sign In
      </span>

          </a>
          </div>
          </div>
          </div>
        </div>
      </aside>
    </SidebarContainer>
    </div>
  );
};

const SidebarContainer = styled.div`
  text-align: center;
  .sidebar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.5rem;
  }
  .close-btn {
    font-size: 2rem;
    background: transparent;
    border-color: transparent;
    color: var(--clr-primary-5);
    transition: var(--transition);
    cursor: pointer;
    color: var(--clr-red-dark);
    margin-top: 0.2rem;
  }
  .close-btn:hover {
    color: var(--clr-red-light);
  }
  .logo {
    justify-self: center;
    height: 45px;
  }
  .links {
    margin-bottom: 2rem;
  }
  .links a {
    display: block;
    text-align: left;
    font-size: 1rem;
    text-transform: capitalize;
    padding: 1rem 1.5rem;
    color: var(--clr-grey-3);
    transition: var(--transition);
    letter-spacing: var(--spacing);
  }

  .links a:hover {
    padding: 1rem 1.5rem;
    padding-left: 2rem;
    background: var(--clr-grey-10);
    color: var(--clr-grey-2);
  }

  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--clr-white);
    transition: var(--transition);
    transform: translate(-100%);
    z-index: -1;
  }
  .show-sidebar {
    transform: translate(0);
    z-index: 999;
  }
  .cart-btn-wrapper {
    margin: 2rem auto;
  }
  @media screen and (min-width: 992px) {
    .sidebar {
      display: none;
    }
  }
`;

export default Sidebar;
