import { useState, useRef, useEffect } from "react";
import { FaYoutube, FaInstagram, FaTwitter } from "react-icons/fa";
import {
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp,
} from "react-icons/md";
import { TiSocialFacebook } from "react-icons/ti";

export const Footer = () => {
  const [showInfo, setShowInfo] = useState(false);
  const [showInfo1, setShowInfo1] = useState(false);
  const [showInfo2, setShowInfo2] = useState(false);
  const [showInfo3, setShowInfo3] = useState(false);
  const [height5, setHeight5] = useState(0);

  const onHeightChange5 = (newHeight) => {
    setHeight5(newHeight);
  };
  const elementRef = useRef(null);
  const resizeTimeoutRef = useRef(null);
  useEffect(() => {
    function handleResize() {
      clearTimeout(resizeTimeoutRef.current);
      resizeTimeoutRef.current = setTimeout(() => {
        if (elementRef.current) {
          const offsetHeight = elementRef.current.offsetHeight;
          const clientHeight = elementRef.current.clientHeight;
          const boundingRect = elementRef.current.getBoundingClientRect();
          const rectHeight = boundingRect.height;

          const calculatedHeight = Math.max(
            offsetHeight,
            clientHeight,
            rectHeight
          );
          onHeightChange5(calculatedHeight);
        }
      }, 200); // Adjust the debounce delay as needed
    }

    handleResize(); // Initial call to set the correct height
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [onHeightChange5]);
  console.log(height5);
  const divStyle = {
    height: height5, // height can be any valid CSS value, e.g., '100px', '50%', 'auto', etc.
  };

  return (
    <div style={divStyle} className=" ">
      <div
        ref={elementRef}
        style={{ top: `${height5}px` }}
        className=" text-white relative bg-black   z-50 w-full rounded-t-[2rem]  "
      >
        <img
          className="absolute top-[-70px]  lg:top-[-180px] w-full z-10"
          src="/src/images/Rectangle 3.svg"
          alt=""
        />
        <div className=" bg-opacity-[10px ] h-[50vh] ">
          <div className="absolute w-full  z-10 rounded-t-[4rem]">
            <div className="container mx-auto pt-4 rounded-t-[4rem] ">
              <div className="  px-6 py-12 rounded-[4rem]  max-w-md mx-auto sm:max-w-xl md:max-w-7xl lg:px-12 md:pt-24 lg:max-w-full xl:mr-0 2xl:col-span-2 ">
                <div className=" hidden lg:flex justify-between flex-col items-center lg:items-start  md:flex-row py-8">
                  <div className="flex ">
                    <ul className="">
                      <li className="font-semibold font-custom">
                        Our Services
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold  mt-2">
                        Weight Loss
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        Muscle Gain
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        Nutrition
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        Coaching
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        Online Sales
                      </li>
                      <li className="text-[#81859F] py-2 text-[14px] font-custom font-semibold ">
                        Group Classes
                      </li>
                    </ul>
                  </div>
                  <div>
                    <ul className="pr-12 py-4 md:p-0">
                      <li className="text-[#FCFCF] text-[14px] font-custom font-semibold ">
                        Overview
                      </li>
                      <li className="text-[#81859F] font-custom font-semibold text-[14px] mt-2">
                        Live Sessions
                      </li>
                      <li className="text-[#81859F] font-custom font-semibold text-[14px] mt-2">
                        Pricing
                      </li>
                      <li className="text-[#81859F] font-custom font-semibold text-[14px] mt-2">
                        Q&A Section
                      </li>

                      <li className="text-[#81859F] font-custom font-semibold text-[14px] mt-2">
                        Support
                      </li>
                      <li className="text-[#81859F] font-custom font-semibold  text-[14px] py-2">
                        Contact Us
                      </li>
                    </ul>
                  </div>
                  <div>
                    <ul className="pr-6 py-4 md:p-0">
                      <li className="font-semibold">Our Addresses</li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        Résidence Ben Melissa
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        Belgaid,Bir El Djir
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        Oran,Algeria
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        {" "}
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        <span className="text-white font-semibold">Email:</span>
                        info@ma-fitness.fr
                      </li>

                      <li className="text-[#81859F] text-[14px] font-custom font-semibold py-2">
                        <span className="text-white font-semibold">Phone:</span>{" "}
                        0781087478
                      </li>
                    </ul>
                  </div>
                  <div>
                    <ul className="pr-20 py-4 md:p-0">
                      <li className="font-semibold">Popular Articles</li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        How to use our latest news on
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        February 22, 2024
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        How to use our latest news on
                      </li>
                      <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                        February 22, 2024
                      </li>
                    </ul>
                  </div>
                </div>

                <div className=" py-4 block lg:hidden ">
                  <ul>
                    <li className="pb-6 border-b-[1px] border-[#81859f] ">
                      <button
                        className="flex items-center justify-between w-full"
                        onClick={() => setShowInfo(!showInfo)}
                      >
                        <p className="font-semibold text-sm  MF">
                          Our Services
                        </p>{" "}
                        {showInfo ? (
                          <MdOutlineKeyboardArrowDown className="text-[#36384a] text-2xl" />
                        ) : (
                          <MdOutlineKeyboardArrowUp className="text-[#36384a]  text-2xl" />
                        )}
                      </button>
                      {showInfo && (
                        <ul>
                          <li className="text-[#81859F] text-sm font-custom font-semibold mt-2">
                            Weight Loss
                          </li>
                          <li className="text-[#81859F] text-sm font-custom font-semibold mt-2">
                            Muscle Gain
                          </li>
                          <li className="text-[#81859F] text-sm font-custom font-semibold mt-2">
                            Nutrition
                          </li>
                          <li className="text-[#81859F] text-sm font-custom font-semibold mt-2">
                            Coaching
                          </li>
                          <li className="text-[#81859F] text-sm font-custom font-semibold mt-2">
                            Online Sales
                          </li>
                          <li className="text-[#81859F] py-2 text-sm font-custom font-semibold ">
                            Group Classes
                          </li>
                        </ul>
                      )}
                    </li>
                    <li className="py-6 border-b-[1px] border-[#000000] ">
                      <button
                        className="flex items-center justify-between w-full"
                        onClick={() => setShowInfo1(!showInfo1)}
                      >
                        <p className="font-semibold text-sm MF ">Overview</p>{" "}
                        {showInfo1 ? (
                          <MdOutlineKeyboardArrowDown className="text-[#36384a] text-2xl" />
                        ) : (
                          <MdOutlineKeyboardArrowUp className="text-[#36384a]  text-2xl" />
                        )}
                      </button>
                      {showInfo1 && (
                        <ul>
                          <li className="text-[#81859F] font-custom font-semibold text-[14px] mt-2">
                            Live Sessions
                          </li>
                          <li className="text-[#81859F] font-custom font-semibold text-[14px] mt-2">
                            Pricing
                          </li>
                          <li className="text-[#81859F] font-custom font-semibold  text-[14px] mt-2">
                            Q&A Section
                          </li>

                          <li className="text-[#81859F] font-custom font-semibold text-[14px] mt-2">
                            Support
                          </li>
                          <li className="text-[#81859F] font-custom font-semibold  text-[14px] py-2">
                            Contact Us
                          </li>
                        </ul>
                      )}
                    </li>
                    <li className="py-6 border-b-[1px] border-[#81859f] ">
                      <button
                        className="flex items-center justify-between w-full"
                        onClick={() => setShowInfo2(!showInfo2)}
                      >
                        <p className="font-semibold MF text-sm ">
                          Our Addresses
                        </p>{" "}
                        {showInfo2 ? (
                          <MdOutlineKeyboardArrowDown className="text-[#36384a] text-2xl" />
                        ) : (
                          <MdOutlineKeyboardArrowUp className="text-[#36384a]  text-2xl" />
                        )}
                      </button>
                      {showInfo2 && (
                        <ul>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            Résidence Ben Melissa
                          </li>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            Belgaid,Bir El Djir
                          </li>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            Oran,Algeria
                          </li>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            {" "}
                          </li>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            <span className="text-white font-semibold">
                              Email:
                            </span>
                            info@ma-fitness.fr
                          </li>

                          <li className="text-[#81859F] text-[14px] font-medium py-2">
                            <span className="text-white font-semibold">
                              Phone:
                            </span>{" "}
                            0781087478
                          </li>
                        </ul>
                      )}
                    </li>
                    <li className="py-6 border-b-[1px] border-[#81859f] ">
                      <button
                        className="flex items-center justify-between w-full"
                        onClick={() => setShowInfo3(!showInfo3)}
                      >
                        <p className="font-semibold MF text-sm">
                          Popular Articles
                        </p>{" "}
                        {showInfo3 ? (
                          <MdOutlineKeyboardArrowDown className="text-[#36384a] text-2xl" />
                        ) : (
                          <MdOutlineKeyboardArrowUp className="text-[#36384a]  text-2xl" />
                        )}
                      </button>
                      {showInfo3 && (
                        <ul>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            How to use our latest news on
                          </li>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            February 22, 2024
                          </li>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            How to use our latest news on
                          </li>
                          <li className="text-[#81859F] text-[14px] font-custom font-semibold mt-2">
                            February 22, 2024
                          </li>
                        </ul>
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div />
            <div className=" flex w-full ">
              <div className="flex flex-col w-full items-start lg:flex-row  p-8 md:justify-between lg:items-center border-t-[1px] border-[#161722] #36384a ">
                <ul className="flex  gap-y-2 flex-col md:flex-row py-4 ">
                  <li className="text-[#81859F] text-[10px]">
                    © 2024 All rights reserved Golden Gym.
                  </li>
                  <li className="text-[#81859F] text-[10px]">Terms</li>
                  <li className="text-[#81859F] text-[10px]">Privacy</li>
                </ul>{" "}
                <div className="pr-12 ">
                  {" "}
                  <img
                    className="h-[50px] w-[50px]  hidden lg:block"
                    src="/src/images/2.png"
                    alt=""
                  />
                </div>
                <div className="flex">
                  <ul className="flex gap-x-2">
                    <li className="h-5 w-5 flex justify-center items-center  rounded-full bg-[#81859F]">
                      <TiSocialFacebook className="text-black " />{" "}
                    </li>
                    <li className="h-5 w-5 flex justify-center items-center  rounded-full bg-[#81859F]">
                      <FaYoutube className="text-black text-xs" />
                    </li>
                    <li className="h-5 w-5 flex justify-center items-center  rounded-full bg-[#81859F]">
                      <FaInstagram className="text-black text-xs" />
                    </li>
                    <li className="h-5 w-5 flex justify-center items-center  rounded-full bg-[#81859F]">
                      <FaTwitter className="text-black text-xs" />
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};
