import { useEffect, useState } from "react";
const Brands = () => {
  const [activeBox, setActiveBox] = useState("box1");
  useEffect(() => {
    const handleScroll = () => {
      const stickyBox = document.getElementById("stickyBox");
      const mainContent1 = document.getElementById("mainContent1");
      const mainContent2 = document.getElementById("mainContent2");
      const mainContent3 = document.getElementById("mainContent3");
      const mainContent4 = document.getElementById("mainContent4");
      const mainContent5 = document.getElementById("mainContent5");
      const mainContent6 = document.getElementById("mainContent6");
      const mainContent7 = document.getElementById("mainContent7");
      const mainContent8 = document.getElementById("mainContent8");
      const mainContent9 = document.getElementById("mainContent9");
      const mainContent10 = document.getElementById("mainContent10");
      const offset = 380;
      // Add references for other main content sections...

      // Check if the sticky box exceeds the height of Main Content1
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent1.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box2");
      } else {
        setActiveBox("box1");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent2.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box3");
      }

      if (
        stickyBox.getBoundingClientRect().top >
        mainContent3.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box4");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent4.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box5");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent5.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box6");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent6.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box7");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent7.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box8");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent8.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box9");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent9.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box10");
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent10.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box11");
      }

      // Add similar checks for other main content sections...
    };
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollPosition = () => {
      setScrollPosition(window.scrollY);

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const windowHeight =
        window.innerHeight || document.documentElement.clientHeight;
      const documentHeight = document.documentElement.scrollHeight;

      const lastVisiblePixels = documentHeight - (scrollTop + windowHeight);

      lastVisiblePixels(lastVisiblePixels);
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollPosition();
          ticking = false;

          // Check if the scroll position is at the top or above
          if (scrollPosition >= 0) {
            // Do something when the scroll starts from the top or above
            console.log("Scroll started from the top or above!");
          }
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollPosition]);

  // const StickyScroll = () => {
  //   const [activeBox, setActiveBox] = useState('box1');
  // }

  useEffect(() => {
    const scrollers = document.querySelectorAll(".scroller");

    // If a user hasn't opted in for reduced motion, then we add the animation
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      addAnimation();
    }

    function addAnimation() {
      scrollers.forEach((scroller) => {
        // add data-animated="true" to every `.scroller` on the page
        scroller.setAttribute("data-animated", "true");

        // Make an array from the elements within `.scroller-inner`
        const scrollerInner = scroller.querySelector(".scroller__inner");
        const scrollerContent = Array.from(scrollerInner.children);

        // For each item in the array, clone it
        // add aria-hidden to it
        // add it into the `.scroller-inner`
        scrollerContent.forEach((item) => {
          const duplicatedItem = item.cloneNode(true);
          duplicatedItem.setAttribute("aria-hidden", "true");
          scrollerInner.appendChild(duplicatedItem);
        });
      });
    }
  }, []);

  return (
    <div className=" relative bg-black">
      <div className="relative bg-black bottom-[50px] rounded-t-[2rem] ">
        <div className="container md:px-12 lg:px-0  lg:py-4     ">
          <div className="max-w-md sm:max-w-xl md:max-w-6xl mx-auto lg:px-8 py-8">
            <div className="lg:px-2  py-12 border-b-[3px] border-[#bbbcc7]  backdrop-blur-[12px] border-opacity-20">
              <span className="text-[#FCFCFC] text-xl md:text-[1.4rem] lg:text-[1.6rem] font-semibold font-custom ">
                All Categories
              </span>
            </div>
            {/* <ScrollCotching/> */}
            <div>
              <div>
                <ul></ul>
              </div>
              <div className="lg:py-10 lg:flex ">
                <div className=" relative  hidden lg:block ">
                  <div className="   stickyTop w-full   ">
                    <ul
                      className="flex flex-col py-5 sticky-box"
                      id="stickyBox"
                    >
                      <li className="text-[#81859f] text-[14px] font-[400] MF pb-3 flex items-center ">
                        <span
                          className={
                            activeBox === "box1" ? "activee box1" : "box1"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></span>
                        <p className="font-custom  pl-2">Muscle Building</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] MF py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box2" ? "activee box2" : "box2"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Recovery</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] MF py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box3" ? "activee box3" : "box3"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Energy Boosters</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] Mf py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box4" ? "activee box4" : "box4"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Weight Management</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] Mf py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box5" ? "activee box5" : "box5"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Joint Support</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] MF py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box6" ? "activee box6" : "box6"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Pre-Workout Formulas</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] MF py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box7" ? "activee box7" : "box7"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Post-Workout Recovery</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] MF py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box8" ? "activee box8" : "box8"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Immune Support</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] MF py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box9" ? "activee box9" : "box9"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">Cognitive Health</p>
                      </li>
                      <li className="text-[#81859f] text-[14px] font-[400] MF py-2 flex items-center ">
                        <div
                          className={
                            activeBox === "box10" ? "activee box10" : "box10"
                          }
                          style={{
                            width: "10px",
                            height: "10px",
                            border: "1px solid transparent",
                            borderRadius: "50%",
                          }}
                        ></div>
                        <p className="pl-2 font-custom">General Health</p>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="lg:px-10  w-full">  
                  <div className="lg:content ">
                    <h3 className="text-[#FCFCFC] py-4 text-sm md:text-base font-[600] font-custom">
                      Muscle Building
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div className="flex items-center gap-x-4 p-3 border hover:bg-black duration-100 cursor-pointer ease-in-out border-[#D1D1FB33]  border-solid  bg-[#12131d] rounded-[0.6rem]">
                        <img className="h-16" src="/src/images/10001.svg" alt="" />
                        <h2 className="text-[#a3a4bf] ] font-custom font-[500] text-xs lg:text-sm">RARI NUTRITION</h2>
                      </div>
                      <div className="flex items-center  gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/10002.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">THE GENIUS BRAND</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/10003.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">RAW SCIENCE TEAM</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/10004.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">REVOLUTION SCIENCE</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/10005.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">THALACY</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/10006.svg" alt="" />
                      <h2 className="text-[#a3a4bf]  font-custom text-xs lg:text-sm">JACKED FACTORY</h2>
                      </div>
                
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent1"
                      className="text-[#FCFCFC]  text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Recovery
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-14 lg:h-16" src="/src/images/10007.svg" alt="" />
                      <h2 className="text-[#a3a4bf]  font-custom text-xs lg:text-sm">muscle tech</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-8 lg:h-18" src="/src/images/10008.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">muscle tech</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-10 lg:h-18" src="/src/images/10009.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">EVLUTION NUTRITION</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100010.svg" alt="" />
                      <h2 className="text-[#a3a4bf]  font-custom text-xs lg:text-sm">BSN</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-8" src="/src/images/100011.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">OPTIMUM NUTRITION</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-18" src="/src/images/100012.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">JOCKO FUELY</h2>
                      </div>
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent2"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Energy Boosters
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                          <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100013.svg" alt="" />
                      <h2 className="text-[#a3a4bf]  font-custom text-xs lg:text-sm">HORBAACH</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100014.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">NOW ENERGY</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100015.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">PIPING ROCK</h2>
                      </div>    
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent3"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Weight Management
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100034.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom  text-xs lg:text-sm">COMPLAN</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100035.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">HERBALIFE</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100036.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">PLIX</h2>
                      </div>
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent4"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Joint Support
                    </h3>
                    <div className="grid grid-cols-3 gap-6">
                      <div className="p-[2rem] border border-[#D1D1FB33]  border-solid  bg-[#12131d] rounded-[0.6rem]">
                        1
                      </div>
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent5"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Pre-Workout Formulas
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                   
                    <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-10 lg:h-18" src="/src/images/100016.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom  text-xs lg:text-sm">Redcon1 <br/>Total War</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100017.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">Cellucor C4</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100018.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">RYSE</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100019.svg" alt="" />
                      <h2 className="text-[#a3a4bf]  font-custom text-xs lg:text-sm">BSN </h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-6 lg:h-18" src="/src/images/100020.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">OPTIMUM NUTRITION</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-6  lg:h-18" src="/src/images/100021.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs py-5 lg:py-0 lg:text-sm">SUPERNOVA</h2>
                      </div>
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent6"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Post-Workout Recovery
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-6 lg:h-18" src="/src/images/100022.svg" alt="" />
                      <h2 className="text-[#a3a4bf]  font-custom text-xs lg:text-sm">Xwerks  Motion</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100023.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">MASS GAiNER</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100024.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">JACKED FACTORY</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100025.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom  text-xs lg:text-sm">MOMENTOUS</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100026.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">AG! GREEN-POWDER</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100027.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">BCAA</h2>
                      </div>
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent7"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Immune Support
                    </h3>
                    <div className="grid  grid-cols-2 md:grid-cols-3 gap-6">
                      <div className="p-[2rem] border border-[#D1D1FB33] border-solid  bg-[#12131d] rounded-[0.6rem]">
                        1
                      </div>
                      <div className="p-[2rem] border border-[#D1D1FB33] border-solid  bg-[#12131d] rounded-[0.6rem]">
                        2
                      </div>
                      <div className="p-[2rem] border border-[#D1D1FB33] border-solid  bg-[#12131d] rounded-[0.6rem]">
                        3
                      </div>
                      <div className="p-[2rem] border border-[#D1D1FB33] border-solid  bg-[#12131d] rounded-[0.6rem] ">
                        4
                      </div>{" "}
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent8"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      Cognitive Health
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div className="p-[2rem] border border-[#D1D1FB33] border-solid  bg-[#12131d] rounded-[0.6rem]">
                        1
                      </div>
                      <div className="p-[2rem] border border-[#D1D1FB33] border-solid  bg-[#12131d] rounded-[0.6rem]">
                        2
                      </div>
                    </div>
                  </div>
                  <div className="lg:content">
                    <h3
                      id="mainContent9"
                      className="text-[#FCFCFC] text-sm md:text-base font-[600] py-4 font-custom"
                    >
                      General Health and Wellness
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100028.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom  text-xs lg:text-sm">GARDENOF LIFE</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-18" src="/src/images/100029.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">THORNE</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-18" src="/src/images/100030.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">GNC</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer  border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100031.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom  text-xs lg:text-sm">MOMENTOUS</h2>
                      </div>
                      <div className="flex items-center gap-x-2 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-10" src="/src/images/100032.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">KLEANATHLETE</h2>
                      </div>
                      <div className="flex items-center gap-x-4 p-3 border border-[#D1D1FB33] hover:bg-black duration-100 cursor-pointer border-solid  bg-[#12131d] rounded-[0.6rem]">
                      <img className="h-16" src="/src/images/100033.svg" alt="" />
                      <h2 className="text-[#a3a4bf] font-custom text-xs lg:text-sm">NORDIC NATURALS</h2>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default Brands;
