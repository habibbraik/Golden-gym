import { FaComment } from "react-icons/fa";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import galleryItems from "../data/data";
const VideosUser = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemClick = (index) => {
    setSelectedItem(index);
  };
  return (
    <div className="container md:p-8  py-8 ">
      <div className="bg-[#15151C] min-h-screen">
      <div className="grid grid-cols-2   xs:grid-cols-3 md:grid-cols-4 gap-4">
        {galleryItems.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col w-full bg-[#0F0F14] rounded-[8px] cursor-pointer ${
              selectedItem === item.id
                ? "border-2 border-solid border-[#5B53FF]"
                : ""
            }`}
            onClick={() => handleItemClick(item.id)}
          >
            <div className="">
              <div className="rounded-t-[8px] overflow-hidden">
                <NavLink to="/live2">
                  <img
                    className=" w-full md:w-60  h-full"
                    src={item.imageSrc}
                    alt={item.altText}
                  />
                </NavLink>
              </div>

              <div className="px-2 py-2">
                <p className="text-[#f1f3f6] text-xs lg:text-sm font-semibold font-sans">
                  {item.title}
                </p>
              </div>
            </div>

            {/* Additional content with flex and grid combination */}
            <div className="flex justify-between px-2 py-2">
              <div className="flex">
                <p className="text-[13px] text-[#7D829C] font-[400] font-sans">
                  {item.author}
                </p>
                <p className="text-[13px] text-[#7D829C] font-[400] font-sans pl-2">
                  {item.date}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <FaComment className="text-[#7D829C] w-[14px] h-[14px]" />
                <p className="text-[13px] pl-1 text-[#7D829C] font-[400] font-sans">
                  {item.comments}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default VideosUser;
