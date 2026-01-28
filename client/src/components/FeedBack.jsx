import { FaUser } from "react-icons/fa6";
const FeedBack = () => {
  return (
    <div className="flex w-full justify-between items-center bg-[#0F0F14] rounded-full px-5 md:px-6 py-2 md:py-3">
      <div className="h-6 w-6  md:w-[2rem] md:h-[2rem] bg-[#646464] flex justify-center items-center  border-[#C0C0C0] border-[1px] rounded-full relative top-0 right-2">
        <FaUser
          className="h-3 md:w-4 md:h-4 "
          style={{ color: "#fcfcfc" }}
        />
      </div>

      <h1 className="text-white text-xs md:text-sm font-semibold">name</h1>
      <h1 className="text-white text-xs md:sm font-semibold  ">video name</h1>
      <h1 className="text-[#5B53FF] text-xs md:sm font-semibold">00:30:12</h1>
      <p className="text-white text-xs  md:text-sm font-semibold hidden md:block">
        i dont understand this part is it possible to re ecplain
      </p>
      <h1 className="text-white text-xs md:text-sm font-semibold">5h ago</h1>
    </div>
  );
};

export default FeedBack;
