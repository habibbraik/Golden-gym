import { IoSearchSharp } from "react-icons/io5";
const SideBarCaoch = () => {

  return (
    <div className="flex items-center bg-[#0F0F14] h-fit py-1 xs:py-2 md:py-3   px-5  rounded-3xl w-[50%] md:w-[30%] overflow-hidden">
      <label htmlFor="id">
        <IoSearchSharp className="text-sm xs:text-xl text-[#585858]" />
      </label>
      <input
        id="id"
        type="text"
        placeholder="Search for video .."
        className="px-2 focus:outline-none bg-[#0F0F14] placeholder:px-0 placeholder:text-[#585858] w-full placeholder:text-xs placeholder:md:px-2 text-sm font-[400] text-white "
      />
    </div>
  );
};

export default SideBarCaoch;
