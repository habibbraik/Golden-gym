import { useState, useEffect,useRef } from "react"
const HeroSupplements = ({onHeightChange}) => {
  // eslint-disable-next-line no-empty-pattern
  const [] = useState(false)
  const elementRef = useRef(null);
  const resizeTimeoutRef = useRef(null);

  const [position, setPosition] = useState({
    box: { translateY: "80%", translateX: "-50%" },
    box27: { translateY: "190%", translateX: "-50%", opacity: 0 },
    box1: { translateY: "-75%", translateX: "-158%" },

    box2: { translateY: "-100%", translateX: "-50%" },

    box3: { translateY: "-75%", translateX: "58%" },

    box4: { translateY: "100%", translateX: "-158%" },

    box5: { translateY: "50%", translateX: "-50%" },

    box6: { translateY: "100%", translateX: "58%" },

    box7: { translateY: "330%", translateX: "-158%" },

    box8: { translateY: "360%", translateX: "-50%" },
    box9: { translateY: "330%", translateX: "58%" },
    box10: { translateY: "440%", translateX: "-158%" },
    box11: { translateY: "470%", translateX: "-50%" },

    box12: { translateY: "440%", translateX: "58%" },
    box13: { translateY: "250%", translateX: "-70%" },
    box14: { translateY: "238%", translateX: "-70%" },
    box15: { translateY: "225%", translateX: "-70%" },
    box16: { translateY: "210%", translateX: "-70%" },
    box17: { translateY: "250%", translateX: "70%" },
    box18: { translateY: "238%", translateX: "70%" },
    box19: { translateY: "225%", translateX: "70%" },
    box20: { translateY: "210%", translateX: "70%" }
  })
  const [, setActiveBox] = useState("box1")
  // style={{
  //   transform: `translate(${position.box25.translateX}, ${position.box25.translateY})`,
  //   transition: 'transform 2000ms ease', }}
  useEffect(() => {
    // Update positions after a delay

    const timeoutId = setTimeout(() => {
      setPosition({
        box27: { translateY: "80%", translateX: "-50%", opacity: 1 },
        box1: { translateY: "-175%", translateX: "-158%" },

        box2: { translateY: "-200%", translateX: "-50%" },

        box3: { translateY: "-175%", translateX: "58%" },

        box4: { translateY: " -200%", translateX: "-158%" },

        box5: { translateY: "-250%", translateX: "-50%" },

        box6: { translateY: "-200%", translateX: "58%" },

        box7: { translateY: "330%", translateX: "-158%" },

        box8: { translateY: "360%", translateX: "-50%" },
        box9: { translateY: "330%", translateX: "58%" },
        box10: { translateY: "440%", translateX: "-158%" },
        box11: { translateY: "470%", translateX: "-50%" },

        box12: { translateY: "440%", translateX: "58%" },
        box13: { translateY: "-50%", translateX: "-70%" },
        box14: { translateY: "-38%", translateX: "-70%" },
        box15: { translateY: "-25%", translateX: "-70%" },
        box16: { translateY: "-25%", translateX: "-70%" },
        box17: { translateY: "-50%", translateX: "70%" },
        box18: { translateY: "-38%", translateX: "70%" },
        box19: { translateY: "-25%", translateX: "70%" },
        box20: { translateY: "-10%", translateX: "70%" }
      })
    }, 0)

    // Clear timeout on component unmount to avoid memory leaks
    return () => clearTimeout(timeoutId)
  }, [])
  useEffect(() => {
    const handleScroll = () => {
      const stickyBox = document.getElementById("stickyBox")
      const mainContent1 = document.getElementById("mainContent1")
      const mainContent2 = document.getElementById("mainContent2")
      const mainContent3 = document.getElementById("mainContent3")
      const mainContent4 = document.getElementById("mainContent4")
      const mainContent5 = document.getElementById("mainContent5")
      const mainContent6 = document.getElementById("mainContent6")
      const mainContent7 = document.getElementById("mainContent7")
      const mainContent8 = document.getElementById("mainContent8")
      const mainContent9 = document.getElementById("mainContent9")
      const mainContent10 = document.getElementById("mainContent10")
      const offset = 380
      // Add references for other main content sections...

      // Check if the sticky box exceeds the height of Main Content1
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent1.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box2")
      } else {
        setActiveBox("box1")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent2.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box3")
      }

      if (
        stickyBox.getBoundingClientRect().top >
        mainContent3.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box4")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent4.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box5")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent5.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box6")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent6.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box7")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent7.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box8")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent8.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box9")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent9.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box10")
      }
      if (
        stickyBox.getBoundingClientRect().top >
        mainContent10.getBoundingClientRect().bottom - offset
      ) {
        setActiveBox("box11")
      }

      // Add similar checks for other main content sections...
    }
    window.addEventListener("scroll", handleScroll)

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const [scrollPosition, setScrollPosition] = useState(0)
  // const [lastVisiblePixels, setLastVisiblePixels] = useState<number>(0);

  useEffect(() => {
    let ticking = false

    const updateScrollPosition = () => {
      setScrollPosition(window.scrollY)

      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const windowHeight =
        window.innerHeight || document.documentElement.clientHeight
      const documentHeight = document.documentElement.scrollHeight

      const lastVisiblePixels = documentHeight - (scrollTop + windowHeight)

      lastVisiblePixels(lastVisiblePixels)
    }

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollPosition()
          ticking = false

          // Check if the scroll position is at the top or above
          if (scrollPosition >= 0) {
            // Do something when the scroll starts from the top or above
            console.log("Scroll started from the top or above!")
          }
        })

        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [scrollPosition])

  const [, setOpacity] = useState(1)
  // const StickyScroll = () => {
  //   const [activeBox, setActiveBox] = useState('box1');
  // }
  const handleScroll = () => {
    const scrollPosition = window.pageYOffset
    const customContainer = document.querySelector(".custom-container")
    const customStickyBox = document.querySelector(".custom-sticky-box")

    if (customContainer && customStickyBox) {
      if (scrollPosition > customContainer.offsetTop) {
        const newOpacity =
          1 - (scrollPosition - customContainer.offsetTop) / 200
        setOpacity(Math.max(0, Math.min(1, newOpacity)))
      } else {
        setOpacity(1)
      }
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])
  useEffect(() => {
    const scrollers = document.querySelectorAll(".scroller")

    // If a user hasn't opted in for reduced motion, then we add the animation
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      addAnimation()
    }

    function addAnimation() {
      scrollers.forEach(scroller => {
        // add data-animated="true" to every `.scroller` on the page
        scroller.setAttribute("data-animated", "true")

        // Make an array from the elements within `.scroller-inner`
        const scrollerInner = scroller.querySelector(".scroller__inner")
        const scrollerContent = Array.from(scrollerInner.children)

        // For each item in the array, clone it
        // add aria-hidden to it
        // add it into the `.scroller-inner`
        scrollerContent.forEach(item => {
          const duplicatedItem = item.cloneNode(true)
          duplicatedItem.setAttribute("aria-hidden", "true")
          scrollerInner.appendChild(duplicatedItem)
        })
      })
    }
  }, [])
  useEffect(() => {
    function handleResize() {
      clearTimeout(resizeTimeoutRef.current);
      resizeTimeoutRef.current = setTimeout(() => {
        if (elementRef.current) {
          const offsetHeight = elementRef.current.offsetHeight;
          const clientHeight = elementRef.current.clientHeight;
          const boundingRect = elementRef.current.getBoundingClientRect();
          const rectHeight = boundingRect.height;

          const calculatedHeight = Math.max(offsetHeight, clientHeight, rectHeight);
          onHeightChange(calculatedHeight);
        }
      }, 200); // Adjust the debounce delay as needed
    }

    handleResize(); // Initial call to set the correct height
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [onHeightChange]);
  return (
    <>
    <div ref={elementRef} className="bg-black  absolute top-0 w-full z-30 rounded-[3rem]  2xl:relative max-w-full  md:block">

    <div className="  bg-black hidden lg:block rounded-[3rem] z-20">
      <div className=" h-[150vh]  lg:h-[240vh] 3xl:h-[120vh] bg-black text-black  w-full overflow-hidden 3xl:overflow-visible  rounded-b-[2rem] shadow   ">
      <div className="3xl:max-w-[82rem]  xl:mx-auto">
        <div className="mx-auto relative bg-black ">

          {/* <div className="absolute top-0 right-1/2 left-1/2 translate-x-[-50%] translate-y-[-150%] "><div className="centered-element"><h2 className="text-[88px] font-semibold text-white leading-[80px] MF w-fit mx-auto text-center MF">Collaborate<br/>
and conquer.</h2><p className="text-center text-white text-[20px] w-fit mx-auto mt-4 leading-[25px] MF">See how brands, agencies, and production teams of all<br/> sizes worldwide use Frame.io to accelerate their <br/> workflow and empower collaboration.</p></div></div> */}

          <div className="absolute w-full h-full    ">
            <div
              className="absolute top-0 lg:-top-20 left-1/2    rounded-3xl translate-y-[180%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box27.translateX}, ${position.box27.translateY})`,
                transition: "transform 2s ease,opacity 2s ease",
                opacity: position.box27.opacity
              }}
            >
              <h2 className="text-[2rem] leading-[1.1] lg:text-[5.5rem] font-semibold  text-[#fcfcfc] lg:leading-[80px]  w-fit mx-auto text-center font-custom">
                Explore our <br />
                supplements.
              </h2>
              <p className="text-center text-[#81859f]    lg:text-xl w-fit mx-auto mt-4 leading-[1.3] lg:leading-[25px] font-custom">
                From muscle development to weight management,
                <br className="hidden lg:block" /> each product is meticulously crafted
                <br className="hidden lg:block" /> to empower your fitness conquest.
              </p>
              <div className="w-fit mx-auto py-4">
              <a className="inline-flex item-center justify-center relative  whitespace-nowrap   py-2 md:py-2 w-fit" href="">
            <span className=" py-2 px-10 flex text-sm    lg:py-3 bg-[rgba(157,157,255,.05)]  hover:bg-[#BDBDF41A]  sm:py-3 lg:text-sm font-semibold font-custom justify-between bg-border-[#D1D1FB33] border border-solid border-[#4f5167] items-center  text-[#f5f5f8] rounded-full   transition duration-300 ease-in-out"><span className="">Shop now</span>
      </span>

          </a>
              </div>
            </div>
            {/*  */}
            <div className="hidden lg:block 3xl:hidden">
            <div
              className="hidden lg:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss    before:absolute before:top-0 before:bottom-0 before:left-10  border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%] translate-y-[-50%]  "
              style={{
                transform: `translate(${position.box13.translateX}, ${position.box13.translateY})`,
                transition: "transform 1800ms ease"
              }}
            >

            </div>


            <div
            className="hidden lg:block   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss    before:absolute before:top-0 before:bottom-0 before:left-10 border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]      translate-x-[-70%] translate-y-[-38%] "
              style={{
                transform: `translate(${position.box14.translateX}, ${position.box14.translateY})`,
                transition: "transform 2000ms ease"
              }}
            >

            </div>

              <div
                className=" h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss    before:absolute before:top-0 before:bottom-0 before:left-10  border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%] translate-y-[-25%]   "
                style={{
                  transform: `translate(${position.box15.translateX}, ${position.box15.translateY})`,
                  transition: "transform 2s ease"
                }}
              >


              </div>
              <br/>


            <div
              className=" h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss    before:absolute before:top-0 before:bottom-0 before:left-10  border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%] translate-y-[-10%]   "
              style={{
                transform: `translate(${position.box16.translateX}, ${position.box16.translateY})`,
                transition: "transform 2s ease"
              }}
            >

            </div>
            </div>
            {/*
             */}

             {/*  */}
             <div className="hidden 3xl:block">
            <div
              className="hidden lg:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2  before:h-56 before:w-60   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%] translate-y-[-50%]  "
              style={{
                transform: `translate(${position.box13.translateX}, ${position.box13.translateY})`,
                transition: "transform 1800ms ease"
              }}
            >

            </div>


            <div
            className="hidden lg:block   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss     border-gray-300 before:right-0  before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-56 before:w-60   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]      translate-x-[-70%] translate-y-[-38%] "
              style={{
                transform: `translate(${position.box14.translateX}, ${position.box14.translateY})`,
                transition: "transform 2000ms ease"
              }}
            >

            </div>

              <div
                className=" h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2  before:h-56 before:w-60    border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%] translate-y-[-25%]   "
                style={{
                  transform: `translate(${position.box15.translateX}, ${position.box15.translateY})`,
                  transition: "transform 2s ease"
                }}
              >


              </div>
              <br/>


            <div
              className=" h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2  before:h-56 before:w-60     border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%] translate-y-[-10%]   "
              style={{
                transform: `translate(${position.box16.translateX}, ${position.box16.translateY})`,
                transition: "transform 2s ease"
              }}
            >

            </div>
            </div>
            {/*  */}
             <div className="hidden lg:block 3xl:hidden  absolute top-0 right-0 z-20 ">
              <div
                className=" hidden lg:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]    before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[70%] translate-y-[-50%] "
                style={{
                  transform: `translate(${position.box17.translateX}, ${position.box17.translateY})`,
                  transition: "transform 1800ms ease"
                }}
              >

              </div>
              <div
                className=" hidden lg:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0   border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[70%] translate-y-[-38%] "
                style={{
                  transform: `translate(${position.box18.translateX}, ${position.box18.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>

              <div
                className=" hidden lg:block   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-x-[70%] translate-y-[-25%]   "
                style={{
                  transform: `translate(${position.box19.translateX}, ${position.box19.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>
              <div
                className=" top-0   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-x-[70%] translate-y-[-10%]   "
                style={{
                  transform: `translate(${position.box20.translateX}, ${position.box20.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>
            </div>
            {/*  */}
            <div className="hidden  3xl:block  absolute top-0 right-0 z-20 ">
              <div
                className=" hidden lg:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]    before:absolute before:top-0 before:bottom-0 before:left-24  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[70%] translate-y-[-50%] "
                style={{
                  transform: `translate(${position.box17.translateX}, ${position.box17.translateY})`,
                  transition: "transform 1800ms ease"
                }}
              >

              </div>
              <div
                className=" hidden lg:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-24   border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[70%] translate-y-[-38%] "
                style={{
                  transform: `translate(${position.box18.translateX}, ${position.box18.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>

              <div
                className=" hidden lg:block   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-24   border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-x-[70%] translate-y-[-25%]   "
                style={{
                  transform: `translate(${position.box19.translateX}, ${position.box19.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>
              <div
                className=" top-0   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-24  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-x-[70%] translate-y-[-10%]   "
                style={{
                  transform: `translate(${position.box20.translateX}, ${position.box20.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>
            </div>
                {/*  */}
            <div
              className="  absolute top-0 left-1/2 h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/Rectangle 48 (3).svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-0  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px"
              style={{
                transform: `translate(${position.box2.translateX}, ${position.box2.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className=" absolute top-80 md:top-0 left-1/2 h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/Rectangle 48 (3).svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-0  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] "
              style={{
                transform: `translate(${position.box1.translateX}, ${position.box1.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute top-80 md:top-0 left-1/2 h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   ccc   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-0  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[100%] translate-x-[58%] "
              style={{
                transform: `translate(${position.box6.translateX}, ${position.box6.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>

            <div
              className="absolute top-[40rem] md:top-0  left-1/2 h-[158px] w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   aaa   before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[50%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box5.translateX}, ${position.box5.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>






            <div
              className="absolute   top-[30rem] ro-[10rem] md:top-0 left-1/2 h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/4.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-0  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[100%] translate-x-[-158%]"
              style={{
                transform: `translate(${position.box4.translateX}, ${position.box4.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>

{/*  */}



            <div className="absolute top-0 w-full z-20 ">
            <div
              className="absolute bottom-[5rem] md:bottom-0 left-1/2 h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/6.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-42 lg:before:h-60  lg:before:w-60  before:w-42    before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[440%] translate-x-[58%]"
              style={{
                transform: `translate(${position.box12.translateX}, ${position.box12.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute bottom-[5rem] md:bottom-0  left-1/2  h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/5.svg')]   before:absolute before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32  before:w-28 border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[470%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box11.translateX}, ${position.box11.translateY})`,
                transition: "transform 3s ease"
              }}
            >


            </div>
            <div
              className="absolute bottom-[5rem] md:bottom-0  left-1/2  h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/10.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28 border-gray-300 before:right-0  before:content-['']   lg:before:h-60  lg:before:w-60 before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[440%] translate-x-[-158%]"
              style={{
                transform: `translate(${position.box10.translateX}, ${position.box10.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute bottom-[-17rem] md:bottom-0 left-1/2 h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/3.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-[''] lg:before:h-60  lg:before:w-60    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-y-[330%] translate-x-[58%]"
              style={{
                transform: `translate(${position.box9.translateX}, ${position.box9.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute bottom-[-17rem] md:bottom-0 left-1/2 h-[158px] w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/11.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-y-[360%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box8.translateX}, ${position.box8.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute bottom-[-17rem] md:bottom-0 left-1/2  h-[158px] w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[330%] translate-x-[-158%]"
              style={{
                transform: `translate(${position.box7.translateX}, ${position.box7.translateY})`,
                transition: "transform 3s ease"
              }}
            >
              </div>
              </div>


          </div>
        </div>
      </div>
      </div>
    </div>
    <div className="bg-black lg:hidden rounded-[3rem]">
    <div className=" rounded-[3rem] bg-black relative z-[9] ">
      <div className=" h-[100vh] xs:h-[200vh] md:h-screen lg:h-[240vh] bg-black text-black  w-full overflow-hidden rounded-b-[2rem] shadow   ">
        <div className="mx-auto relative bg-black ">

          {/* <div className="absolute top-0 right-1/2 left-1/2 translate-x-[-50%] translate-y-[-150%] "><div className="centered-element"><h2 className="text-[88px] font-semibold text-white leading-[80px] MF w-fit mx-auto text-center MF">Collaborate<br/>
and conquer.</h2><p className="text-center text-white text-[20px] w-fit mx-auto mt-4 leading-[25px] MF">See how brands, agencies, and production teams of all<br/> sizes worldwide use Frame.io to accelerate their <br/> workflow and empower collaboration.</p></div></div> */}

          <div className="absolute w-full h-full   ">
            <div
              className="absolute top-[13rem] md:top-[0rem]   left-1/2 w-full z-40  rounded-3xl translate-y-[180%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box27.translateX}, ${position.box27.translateY})`,
                transition: "transform 2s ease,opacity 2s ease",
                opacity: position.box27.opacity
              }}
            >
              <h2 className=" text-[1.5rem] xs:text-[2rem] leading-[1.1]  md:text-[3rem] font-semibold  text-[#fcfcfc] lg:leading-[80px]  w-fit mx-auto text-center font-custom">
                {/* Explore our <br />
                supplements. */}
                Explore our
                supplements.
              </h2>
              <p className="text-center text-[#81859f] font-medium max-w-lg mx-auto text-sm md:text-xl w-full  mt-2 lg:mt-4 leading-[1.3] lg:leading-[25px] font-custom">
                From muscle development to weight management,
                <br className="hidden md:block" /> each product is meticulously crafted
                <br className="hidden md:block" /> to empower your fitness conquest.
              </p>
              <div className="w-fit mx-auto py-2 lg:py-4">
              <a className="inline-flex item-center justify-center relative  whitespace-nowrap   py-2 md:py-2 w-fit" href="">
            <span className=" py-2 px-10 flex text-xs     lg:py-3 bg-[rgba(157,157,255,.05)]  hover:bg-[#BDBDF41A]  sm:py-3 lg:text-sm font-semibold font-custom justify-between bg-border-[#D1D1FB33] border border-solid border-[#4f5167] items-center  text-[#f5f5f8] rounded-full   transition duration-300 ease-in-out"><span className="">Shop now</span>
      </span>

          </a>
              </div>
            </div>

            <div
              className="hidden md:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss    before:absolute before:top-0 before:bottom-0 before:left-12  border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%] translate-y-[-50%]  "
              style={{
                transform: `translate(${position.box13.translateX}, ${position.box13.translateY})`,
                transition: "transform 1800ms ease"
              }}
            >

            </div>

            <div
            className="hidden md:block   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss    before:absolute before:top-0 before:bottom-0 before:left-12  border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]      translate-x-[-70%] translate-y-[-38%] "
              style={{
                transform: `translate(${position.box14.translateX}, ${position.box14.translateY})`,
                transition: "transform 2000ms ease"
              }}
            >

            </div>
            <div
                className="hidden md:block h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   sss    before:absolute before:top-0 before:bottom-0 before:left-12  border-gray-300 before:right-0   before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[-70%]    "
                style={{
                  transform: `translate(${position.box15.translateX}, ${position.box15.translateY})`,
                  transition: "transform 2s ease"
                }}
              >


              </div>



            {/*  */}
             <div className="absolute top-0 right-0 z-20 ">
              <div
                className=" hidden md:block  h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]    before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[70%] translate-y-[-50%] "
                style={{
                  transform: `translate(${position.box17.translateX}, ${position.box17.translateY})`,
                  transition: "transform 1800ms ease"
                }}
              >

              </div>
              <div
                className=" hidden md:block h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-x-[70%] translate-y-[-38%] "
                style={{
                  transform: `translate(${position.box18.translateX}, ${position.box18.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>

              <div
                className=" hidden md:block   h-[158px] w-[224px] lg:h-[258px] relative before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-24  before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-x-[70%] translate-y-[-25%]   "
                style={{
                  transform: `translate(${position.box19.translateX}, ${position.box19.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>
              <div
                className=" hidden  h-[158px] w-[224px]   lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25      before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-x-[70%] translate-y-[-10%]   "
                style={{
                  transform: `translate(${position.box20.translateX}, ${position.box20.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>
            </div>
                {/*  */}



            <div
              className="  absolute top-[11rem] h-32 w-48 aaa  left-1/2 md:h-[158px] md:w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25      before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]"
              style={{
                transform: `translate(${position.box2.translateX}, ${position.box2.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className=" absolute h-32 w-48   md:top-0  bbb  left-1/2 md:h-[158px] md:w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25      before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] "
              style={{
                transform: `translate(${position.box1.translateX}, ${position.box1.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>

            <div
              className="absolute top-[22rem] md:top-0 h-32 w-48  bbb  left-1/2 md:h-[158px] md:w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25      before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] "
              style={{
                transform: `translate(${position.box6.translateX}, ${position.box6.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>

            <div
                className="absolute left-1/2 top-[13rem] md:h-[158px] md:w-[224px]  h-32 w-48 lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] aaa from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25      before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-x-[70%] translate-y-[-10%]   "
                style={{
                  transform: `translate(${position.box6.translateX}, ${position.box6.translateY})`,
                  transition: "transform 2s ease"
                }}
              >

              </div>
            <div
              className="absolute top-[23rem] md:top-0 h-32 w-48 left-1/2 md:h-[158px] md:w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   aaa   before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[50%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box5.translateX}, ${position.box5.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>

            <div
                className="absolute  top-[13rem] left-1/2  h-32 w-48 md:h-[158px] md:w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   aaa   before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[50%] translate-x-[-50%]"
                style={{
                  transform: `translate(${position.box4.translateX}, ${position.box4.translateY})`,
                  transition: "transform 2s ease"
                }}
              >


              </div>

            <div
              className="absolute   top-[22rem] md:top-0 h-32 w-48  bbb left-1/2 md:h-[158px] md:w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25    before:absolute before:bottom-0  before:top-1/2 before:translate-[-50%]  before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[100%] translate-x-[-158%]"
              style={{
                transform: `translate(${position.box4.translateX}, ${position.box4.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>

{/*  */}



            <div className="absolute top-0 w-full z-20 ">
            <div
              className="absolute bottom-[-15rem] md:bottom-[-5rem] lg:bottom-0 h-32 w-48 left-1/2  md:h-[158px] md:w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   bbb   before:absolute before:top-0 before:bottom-0 before:left-0  border-gray-300 before:right-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-28 lg:before:h-60  lg:before:w-60  before:w-28    before:content-['']    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[440%] translate-x-[58%]"
              style={{
                transform: `translate(${position.box12.translateX}, ${position.box12.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute md:bottom-[-5rem] bottom-[-15rem]  lg:bottom-0  left-1/2  md:h-[158px]  md:w-[224px] h-32 w-48 lg:h-[258px] before:z-20 border bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/5.svg')]   before:absolute before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32  before:w-28 border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[470%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box11.translateX}, ${position.box11.translateY})`,
                transition: "transform 3s ease"
              }}
            >


            </div>
            <div
              className="absolute bottom-[-15rem] md:bottom-[-5rem] lg:bottom-0  left-1/2   md:h-[158px]  md:w-[224px] h-32 w-48 lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/10.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0  before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28 border-gray-300 before:right-0  before:content-['']   lg:before:h-60  lg:before:w-60 before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[440%] translate-x-[-158%]"
              style={{
                transform: `translate(${position.box10.translateX}, ${position.box10.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute bottom-[-15rem] md:bottom-[-5rem] lg:bottom-0 left-1/2  md:h-[158px]  md:w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage h-32 w-48  border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/3.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-[''] lg:before:h-60  lg:before:w-60    before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-y-[330%] translate-x-[58%]"
              style={{
                transform: `translate(${position.box9.translateX}, ${position.box9.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute bottom-[-15rem]  md:bottom-[-5rem] lg:bottom-0 left-1/2  md:h-[158px] md:w-[224px] lg:h-[258px]  before:z-[20] border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage h-32 w-48 border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/11.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px]  translate-y-[360%] translate-x-[-50%]"
              style={{
                transform: `translate(${position.box8.translateX}, ${position.box8.translateY})`,
                transition: "transform 3s ease"
              }}
            >

            </div>
            <div
              className="absolute  bottom-[-15rem] md:bottom-[-5rem] lg:bottom-0 left-1/2  md:h-[158px] md:w-[224px] lg:h-[258px] before:z-20 border  bg-gradient-to-br from-[#525252] from-36%  to-[#000000] to-25%  rounded-3xl porsntage h-32 w-48 border-[#BDBDF41A] border-opacity-25   before:bg-[url('src/images/1.svg')]   before:absolute before:top-0 before:bottom-0 before:left-0 before:top-1/2 before:translate-[-50%] before:bottom-0 before:left-1/2    transform before:-translate-x-1/2 before:-translate-y-1/2 before:h-32 before:w-28  border-gray-300 before:right-0  before:content-['']  lg:before:h-60  lg:before:w-60  before:bg-cover  before:bg-center before:bg-no-repeat lg:w-[324px] translate-y-[330%] translate-x-[-158%]"
              style={{
                transform: `translate(${position.box7.translateX}, ${position.box7.translateY})`,
                transition: "transform 3s ease"
              }}
            >
              </div>
              </div>


          </div>
        </div>
      </div>
    </div>
    </div>

    </div>

</>
  )
}

export default HeroSupplements
