import { IoIosArrowBack } from "react-icons/io";
import { VideoPlayer } from "../components";
import { FaUser } from "react-icons/fa6";
import { IoNotifications } from "react-icons/io5";
import { BiQuestionMark } from "react-icons/bi";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosMore } from "react-icons/io";
import { IoMdAdd } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { MdSaveAlt } from "react-icons/md";
import { FaRegCheckCircle } from "react-icons/fa";
import { AiOutlineLike } from "react-icons/ai";
import { BiWorld } from "react-icons/bi";
import { IoCheckbox } from "react-icons/io5";
import { MdEmojiEmotions } from "react-icons/md";
import { BiSolidTime } from "react-icons/bi";
import { FaPaintBrush } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { Link } from "react-router-dom";
export const SingleLive = () => {
  return (
    <>
      <div className="bg-[#15151C]">
        <div className="2xl:container 2xl:px-0">
          <div className="overflow-hidden ">
            <div className="text-white  bg-[#15151C] h-full  ">
              <div className="flex justify-between py-3 px-2 bg-[#20222b] items-center overflow-hidden">
                <div className="flex items-center">
                  <Link to="/dashboard-user">
                    <span className="text-white ">
                      {" "}
                      <IoIosArrowBack className="text-[#5B53FF]  w-7 h-7" />
                    </span>
                  </Link>
                  <span className="font-[400] text-[15px] font-sans pl-2 "></span>
                </div>
                <div className="flex items-center">
                  <div className="hidden md:flex items-center pr-32">
                    <div className="rounded-[6px] h-fit px-3 py-1 bg-[#323745]  flex justify-center items-center">
                      {" "}
                      <p className="text-[14px] text-[#ffffff] font-meduim pr-1 ">
                        No status
                      </p>{" "}
                      <IoIosArrowDown
                        className="w-[12px] h-[12px]"
                        style={{ color: "#fcfcfc" }}
                      />{" "}
                    </div>{" "}
                    <div>
                      <div className="rounded-[6px] h-fit px-2 py-2 mx-2 bg-[#323745]  flex justify-center items-center">
                        {" "}
                        <IoIosMore />{" "}
                      </div>
                    </div>
                    <div className="flex">
                      {" "}
                      <div className="  rounded-[6px] h-fit px-5 py-1.5 mx-2 bg-[#5B53FF] flex justify-center items-center">
                        {" "}
                        <p className=" text-[14px] text-[#ffffff] font-sans font-meduim ">
                          Share
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-x-4">
                    <div className="w-9 h-9 bg-[#323745] rounded-full flex justify-center items-center">
                      <FaUser
                        className="text-base"
                        style={{ color: "#fcfcfc" }}
                      />
                    </div>

                    <div className="w-9 h-9 bg-[#323745] rounded-full flex justify-center items-center ">
                      <IoNotifications
                        className="text-base"
                        style={{ color: "#fcfcfc" }}
                      />
                    </div>
                    <div className="w-9 h-9 bg-[#323745] rounded-full flex justify-center items-center">
                      <BiQuestionMark
                        className="text-lg"
                        style={{ color: "#fcfcfc" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row h-full ">
                <div className="lg:w-[65%] pt-8 md:pt-0  h-full bg-[#15151C] ">
                  <div className="container mx-auto      ">
                    <div className=" lg:max-w-6xl mx-auto   lg:px-8 pt-2 py-3">
                      <div className="">
                        <VideoPlayer />
                      </div>
                    </div>
                  </div>
                  <div className="container  md:mx-auto  pb-2 md:py-4   ">
                    <div className="max-w-full  lg:max-w-6xl mx-auto ">
                      <div className="w-full bg-[#2B2F3B] h-full rounded-[8px]">
                        <div className="px-6  ">
                          <div className="flex items-center py-2  ">
                            <div className="w-6 h-6  rounded-full relative top-0 right-2">
                              <img
                                className="rounded-full"
                                src="src/images/bib.jpg"
                                alt=""
                              />{" "}
                            </div>
                            <input
                              type="text"
                              placeholder="Leave your comment here..."
                              className="px- py-2  w-full focus:outline-none bg-[#2B2F3B] placeholder:text-[#B8C1CF] font-sans text-xs md:text-sm  font-[400] text-white "
                            />
                          </div>
                          <div className="flex justify-between py-1">
                            <div className="flex  ">
                              <div>
                                <div className="px py-2 bg-[#20222B] rounded-lg w-fit flex items-center px-1">
                                  <span className="pl-1">
                                    <BiSolidTime className="text-[#5B53FF] w-4 h-4 md:h-5 md:w-5 " />
                                  </span>
                                  <p className="text-[#5242FF]  text-xs sm:text-sm pl-1">
                                    00:00
                                  </p>
                                  <span className="px-1">
                                    <IoCheckbox className="text-[#5B53FF] w-4 h-4 md:h-5 md:w-5" />
                                  </span>
                                </div>
                              </div>
                              <div className="bg-[#20222B] flex items-center rounded-[6px] mx-4 px-2">
                                <BiWorld className="text-[#5B53FF]  w-4 h-4 md:h-5 md:w-5" />
                                <p className="text-[#b8C1CF] text-xs md:text-sm font-sans px-2 ">
                                  Everyone
                                </p>
                                <IoIosArrowDown
                                  className="w-3 h-3"
                                  style={{ color: "#fcfcfc" }}
                                />
                              </div>
                            </div>
                            <div className="flex items-center">
                              <div className="mr-4">
                                <MdEmojiEmotions className=" w-4 h-4 md:h-5 md:w-5" />
                              </div>
                              <div>
                                <p className="px-2  bg-[#636882] rounded-[6px] text-xs md:text-base  py-1">
                                  send
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-[35%] bg-[#20222b] ">
                  <div>
                    <div className="py-3 px-4 border-t border-solid border-black">
                      <span className="text-[#f1f3f6] font-[600] text-[14px] font-sans">
                        Emaery
                      </span>
                      <span className="text-[#636882] text-[13px] font-[400] pl-4 font-sans">
                        uploaded 2mo ago
                      </span>
                    </div>
                    <div className="flex px-4 py-3">
                      {" "}
                      <div className="p-1 text-[#aab3c4] font-bold bg-[#323745] rounded-[6px]">
                        <IoMdAdd />
                      </div>
                      <p className="pl-3 text-[14px] font-semibold font-sans text-[#aab3c4]">
                        Add Description
                      </p>
                    </div>
                    <div className="flex  px-4  pb-2 pt-3 border-b border-solid border-black">
                      <div className="text-[#f1f3f6] font-sans text-[14px] font-[400]">
                        4 Comments
                      </div>
                      <div>
                        <p className="="></p>
                        <p className="text-[#636882] font-sans text-[14px] font-[300] pl-4 ">
                          {" "}
                          File information{" "}
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-between px-4 py-3 border-b border-solid border-black">
                      <div className="flex items-center">
                        <p className="text-[13px] text-[#aab4c3] font-[400] font-sans pr-1">
                          Timecode
                        </p>
                        <IoIosArrowDown
                          className="w-[12px] h-[14px]"
                          style={{ color: "#aab4c3" }}
                        />{" "}
                      </div>
                      <div>
                        <div className="flex">
                          <div className="flex">
                            <div>
                              <IoSearch className="w-[23px] h-[23px] text-[#aab3c4]" />{" "}
                            </div>
                            <div className="px-3">
                              <MdSaveAlt className="w-[23px] h-[23px] text-[#aab3c4]" />
                            </div>{" "}
                            <div className="flex justify-center items-center">
                              <span className="text-[13px] font-[300] text-[#aab3c4] font-sans pr-2">
                                Hide
                              </span>
                              <FaRegCheckCircle className="text-[#aab3c4]" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className=" bg-[#0] overflow-hidden   relative  ">
                    <div className="absolute bottom-10 rounded-full  bg-black w-[80%] left-[10%] z-20 ">
                      <div className=" flex w-full items-center justify-end rounded-2xl bg-[#6661ff]">
                        <p className="text-white text-center text-[14px]  font-[400] font-sans w-full rounded-2xl">
                          2 new comments
                        </p>
                        <div className="px-4 bg-[#5b53ff] py-2 rounded-r-2xl ">
                          <IoMdClose className="text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <div></div>
                      </div>
                    </div>{" "}
                    <div className="flex justify-between items-center ">
                      {" "}
                      <div className="w-full h-[480px] overflow-auto border-black  scroll-box">
                        <div className="grid grid-rows-10 ">
                          <div className="text-white flex flex-col    ">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-[400] font-sans pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-[400] font-sans pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-[400] font-sans pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>{" "}
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-[400] font-sans pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[800] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-[400] font-sanspl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-medium pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-medium pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-medium pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-medium pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200] font-sans ">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-medium pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200]">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-10 h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-medium pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200]">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>
                          <div className="text-white flex flex-col border-t border-solid border-black">
                            <div className="flex items-center  px-1 pt-3 ">
                              <div className="w-[6px] h-[6px] bg-[#5b53ff] rounded-full self-start"></div>
                              <div className="pr-2">
                                <div className="w-[24px] h-[24px] bg-black rounded-full relative top-0 left-2">
                                  <img
                                    className="rounded-full"
                                    src="src/images/image_1548797560.jpg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <p className="text-[#f1f3f6]  text-[14px] font-[400] font-sans pl-3">
                                zahir{" "}
                                <span className="text-[#7d829c] text-[14px] font-[400] font-sans ">
                                  2mo
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="px-4 pb-3">
                            <div className="flex justify-start gap-3  py-2">
                              <span className=" font-[700] font-sans text-[14px] text-[#5b53ff]">
                                00:14
                              </span>
                              <div className="relative">
                                <FaPaintBrush className="absolute left-[-3px] w-[15px] z-[999] h-[15px] text-[#5b53ff] " />{" "}
                              </div>
                              <span className="text-[#b8c1cf] text-[14px] font-medium pl-3 ">
                                Should we blur this logo?
                              </span>
                            </div>
                            <div className="flex items-center pB-3">
                              <span className="text-[#b8c1cf] pr-2 text-[14px] font-[200]">
                                Reply
                              </span>
                              <AiOutlineLike className="text-[#b8c1cf]" />
                            </div>
                          </div>{" "}
                          <div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div>
                  <div></div>
                </div>{" "}
              </div>
            </div>
          </div>
          <main className="bg-[#15151C] py-12 px-5">
            <div className="mx-auto w-full max-w-4xl">
              <div className="space-y-3 pt-8 text-lg leading-relaxed text-white opacity-70">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className={
                      "w-full rounded-md bg-[#2B2F3B] " +
                      // No this is not how you should make random classes <3
                      (Math.random() > 0.5 ? "h-20" : "h-48")
                    }
                  />
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};
export default SingleLive;
