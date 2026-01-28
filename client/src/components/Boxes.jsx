import { useEffect, useState } from "react"

export const Boxes = () => {
  const [scrollPosition, setScrollPosition] = useState(0)
  const [isScrolled1, setIsScrolled1] = useState(false);
  const [isScrolled2, setIsScrolled2] = useState(false);
  const [isScrolled3, setIsScrolled3] = useState(false);
  const [isScrolled4, setIsScrolled4] = useState(false);
  const [isScrolled5, setIsScrolled5] = useState(false);
  const [isScrolled6, setIsScrolled6] = useState(false);
  const [isScrolled7, setIsScrolled7] = useState(false);
  const [isScrolled8, setIsScrolled8] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement1 = document.getElementById('scrollTarget1');


      if (targetElement1) {
        const topPosition1 = targetElement1.getBoundingClientRect().top+200;
        setIsScrolled1(topPosition1 < window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement1 = document.getElementById('scrollTarget1');


      if (targetElement1) {
        const topPosition1 = targetElement1.getBoundingClientRect().top+200;
        setIsScrolled1(topPosition1 < window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement2 = document.getElementById('scrollTarget2');


      if (targetElement2) {
        const topPosition2 = targetElement2.getBoundingClientRect().top+200;
        setIsScrolled2(topPosition2 < window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement3 = document.getElementById('scrollTarget3');


      if (targetElement3) {
        const topPosition3 = targetElement3.getBoundingClientRect().top+200;
        setIsScrolled3(topPosition3 < window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement4 = document.getElementById('scrollTarget4');


      if (targetElement4) {
        const topPosition4 = targetElement4.getBoundingClientRect().top+200;
        setIsScrolled4(topPosition4 < window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement5 = document.getElementById('scrollTarget5');


      if (targetElement5) {
        const topPosition5 = targetElement5.getBoundingClientRect().top+200;
        setIsScrolled5(topPosition5< window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement6 = document.getElementById('scrollTarget6');


      if (targetElement6) {
        const topPosition6 = targetElement6.getBoundingClientRect().top+200;
        setIsScrolled6(topPosition6< window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement7 = document.getElementById('scrollTarget7');


      if (targetElement7) {
        const topPosition7 = targetElement7.getBoundingClientRect().top+200;
        setIsScrolled7(topPosition7< window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const targetElement8 = document.getElementById('scrollTarget8');


      if (targetElement8) {
        const topPosition8 = targetElement8.getBoundingClientRect().top+200;
        setIsScrolled8(topPosition8< window.innerHeight);
      }

    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  // const translationSpeed: number = 0.5; // Adjust the translation speed as needed
  {
    /* <div style={{ padding: '0px', transform: `translate3d(0, ${scrollPosition * translationSpeed}px, 0)` }}> */
  }
  useEffect(() => {
    let ticking = false

    const updateScrollPosition = () => {
      setScrollPosition(window.scrollY)
    }

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollPosition()
          ticking = false
        })

        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])
  return (
    <div className=" rounded-[2rem]  mx-auto">
      <div className="max-w-xl    sm:max-w-8xl lg:max-w-6xl mx-auto md:max-w-6xl   py-0 lg:py-8">
        <div className="    flex flex-col md:flex-row    md:gap-y-0 w-full md:justify-between md:items-center  translate-y-[30%]  md:translate-y-[133%] ">
          <div className="max-w-full lg:max-w-full px-4  lg:px-0 h-full flex-col">
            <div className="lg:text-3xl text-xl leading-[1.2] md:text-2xl text-[#FCFCFC] font-custom   md:leading-[30px] font-semibold">
              Pitch-perfect
             <h2> Coaching Experiences.</h2>
            </div>
            <p className=" text-sm   xs:text-base lg:text-lg   md:max-w-xs lg:max-w-sm text-[#81859F] font-custom  pb-3 lg:leading-[24px]  mt-1 lg:mt-4">
              Transform routine reviews into  engaging experiences
              tailored
               to your fitness journey.

              Choose layouts and navigation
              options that best suit your coaching  needs.Add your own
              branding for a  unique and lasting impression, reflecting{" "}
               your commitment to excellence in online
              coaching.
            </p>
          </div>



        <div id='scrollTarget'
           className={`  lg:w-[490px] lg:h-[342px]  box   w-[255.17px] h-[177.94px]  md:w-[330px] md:h-[250px]  transition-transform duration-[1s] translate-y-[90%] md:translate-y-0 translate-x-[30%]  md:translate-x-[-20%]  lg:translate-x-[-40%] ${isScrolled1 ? '   ' : ''}`}
          >
            <img
              className="w-full h-full  rounded-xl"
              src="/src/images/Sans titre-3.png"
              alt=""
            />
          </div>
          {/* <div   className="h-[527.47px] w-[521.68px] hidden lg:block rounded-[2rem] card27 img card27 image-container shadown"><div className="image-container h-full"><img className={`h-[100vh] w-full transition-transform duration-[1s]${isScrolled1 ? ' translate-x-[-40%]  ' : ''} `} src="src/images/Julian Edelman gets to work in new Samsonite commercial.jpg" alt="" /></div></div> */}

          </div>
        <div id='scrollTarget1'
          className={`relative lg:w-[490px] lg:h-[342px]  w-[255.17px] h-[177.94px] md:w-[330px] md:h-[250px]   border border-transparent rounded-3xl shadow-lg box translate-x-[180%]  lg:translate-x-[200%] translate-y-[180%] transition-transform  duration-[1.2s] ${isScrolled1 ? 'boxxx1 translate-y-[140%]' : 'translate-y-[180%] '}`}
        >
          <img
            className=" rounded-xl w-full h-full"
            src="/src/images/Sans titre-2.png"
            alt=""
          />
        </div>
        <div  id='scrollTarget2'
          className={`lg:w-[490px] lg:h-[342px] w-[255.17px] h-[177.94px] md:w-[330px] md:h-[250px]  box translate-x-[60%] translate-y-[170%] transition-transform  duration-[1.2s]  ${isScrolled2 ? 'boxxx2  translate-y-[140%]' : ''}  `}
        >
          <img
            className="w-full h-full rounded-xl"
            src="/src/images/Sans titre-11.png"
            alt=""
          />
        </div>
        <div id='scrollTarget3'
          className={`lg:w-[490px] lg:h-[342px] w-[255.17px] h-[177.94px] box md:w-[330px] md:h-[250px]   translate-x-[-70%] translate-y-[90%] transition-transform  duration-[1.2s] ${isScrolled3 ? 'boxxx2  boxxx3 translate-y-[60%]' : ''}   `}
        >
          {" "}
          <img
            className="w-full h-full rounded-xl"
            src="/src/images/Sans titre-1.png"
            alt=""
          />
        </div>
        <div id='scrollTarget4'
          className={`lg:w-[490px] lg:h-[342px] w-[255.17px] h-[177.94px] box md:w-[330px] md:h-[250px]    translate-x-[180%] translate-y-[50%] transition-transform duration-[1.2s]  ${isScrolled4 ? 'boxxx4  translate-y-[15%]' : ''}  `}
        >
          {" "}
          <img
            className="w-full h-full rounded-xl"
            src="/src/images/Sans titre-12.png"
            alt=""
          />
        </div>
        <div id='scrollTarget5'
          className={`lg:w-[490px] lg:h-[342px] w-[255.17px] h-[177.94px] box md:w-[330px] md:h-[250px]  translate-x-[45%] translate-y-[30%] transition-transform  duration-[1.2s] ${isScrolled5 ? ' boxxx5 translate-y-[5%] ' : ''}  `}
        >
          <img
            className="w-full h-full rounded-xl"
            src="/src/images/1.png"
            alt=""
          />
        </div>
        <div id='scrollTarget6'
          className={`lg:w-[490px] lg:h-[342px] w-[255.17px] h-[177.94px] md:w-[330px] md:h-[250px]  box translate-x-[-80%] translate-y-[-30%] transition-transform  duration-[1.2s] shadow ${isScrolled6 ? 'boxxx6 translate-y-[-50%]' : ''} `}
        >
          <img
            className="w-full h-full rounded-xl"
            src="/src/images/Sans titre-111.png"
            alt=""
          />
        </div>
        <div id='scrollTarget7'
          className={`lg:w-[490px] lg:h-[342px] w-[255.17px] h-[177.94px] md:w-[330px] md:h-[250px]  box translate-x-[165%] translate-y-[-90%] transition-transform  duration-[1.2s] ${isScrolled7 ? 'boxxx7 translate-y-[-120%]' : ''}`}
        >
          <img
            className="w-full h-full rounded-xl "
            src="/src/images/Sans titre-10.png"
            alt=""
          />
        </div>
        <div id='scrollTarget8'
          className={`lg:w-[490px] lg:h-[342px] w-[255.17px] h-[177.94px] md:w-[330px] md:h-[250px]  box translate-x-[35%]  translate-y-[-100%] transition-transform  duration-[1.2s] ${isScrolled8 ? 'boxxx8 translate-y-[-130%]' : ''} `}
        >
          <img
            className="w-full h-full rounded-xl"
            src="/src/images/Sans titre-8.png"
            alt=""
          />
        </div>
      </div>
    </div>
  )
}
