import { useEffect, useState } from "react";
import { useProductsContext } from "../context/products_context";
import Brands from "../components/Brands";
import  FeaturedProduct  from "./FeaturedProduct";
const FeaturedProducts = () => {
  const {topSales_productsSupplemts: products,fetchProducts } = useProductsContext();

  const [, setPosition] = useState({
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
    box20: { translateY: "210%", translateX: "70%" },
  });

  // style={{
  //   transform: `translate(${position.box25.translateX}, ${position.box25.translateY})`,
  //   transition: 'transform 2000ms ease', }}
  useEffect(()=>{
    fetchProducts()
  },[])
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
        box16: { translateY: "-10%", translateX: "-70%" },
        box17: { translateY: "-50%", translateX: "70%" },
        box18: { translateY: "-38%", translateX: "70%" },
        box19: { translateY: "-25%", translateX: "70%" },
        box20: { translateY: "-10%", translateX: "70%" },
      });
    }, 0);

    // Clear timeout on component unmount to avoid memory leaks
    return () => clearTimeout(timeoutId);
  }, []);
  useEffect(() => {
    const handleScroll = () => {};
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [scrollPosition, setScrollPosition] = useState(0);
  // const [lastVisiblePixels, setLastVisiblePixels] = useState<number>(0);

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

  const [opacity, setOpacity] = useState(1);
  // const StickyScroll = () => {
  //   const [activeBox, setActiveBox] = useState('box1');
  // }
  const handleScroll = () => {
    const scrollPosition = window.pageYOffset;
    const customContainer = document.querySelector(".custom-container");
    const customStickyBox = document.querySelector(".custom-sticky-box");

    if (customContainer && customStickyBox) {
      if (scrollPosition > customContainer.offsetTop) {
        const newOpacity =
          1 - (scrollPosition - customContainer.offsetTop) / 200;
        setOpacity(Math.max(0, Math.min(1, newOpacity)));
      } else {
        setOpacity(1);
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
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
    <>
        <div className=" h-[90vh] custom-container  relative top-[90px]  lg:top-[-100px] opacity-[25%]  z-20 ">
          <div
            className=" stickyOpacity   custom-sticky-box   top-[20.8rem]"
            id="customStickyBox"
          > 
            <div className="flex gap-x-4  ">
                  <div className="w-[calc(100%/6)] hidden lg:block    translate-y-[-50%] " style={{ opacity }}>
                    <div className="flex justify-end ">
                  <div className="  hidden lg:w-[5rem] lg:h-[5rem] overflow-hidden bg-[#0f1014] rounded-xl lg:flex justify-center items-center">
                      <img className="w-full h-full" src="/src/images/100012.svg" alt="" />
                    </div></div>
                    <div className="flex justify-center pt-12">
                    <div className="hidden lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl lg:flex justify-center items-center">
                    <img className="h-full w-full   rounded-xl" src="/src/images/100034.svg" alt="" />
                    </div></div>
                  </div>
              <div className="w-[calc(100%/6)]  translate-y-[-25%]  lg:translate-y-[0%] translate-x-[-50%] lg:translate-x-[-25%]" style={{ opacity }}>
              <div className="flex justify-end ">
              <div className="hidden lg:w-[5rem] lg:h-[5rem]  bg-[#0f1014] rounded-xl lg:flex justify-center items-center">
                <img className="w-full h-full" src="/src/images/10003.svg" alt="" />
                </div></div>
                <div className="flex justify-center pt-12">
                <div className="w-[4rem] h-[4rem] lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl flex justify-center items-center">
                
                <img className="w-full h-full rounded-xl" src="/src/images/100017.svg" alt="" />
                </div></div>
              </div>
                  <div className="w-[calc(100%/6)] translate-y-[25%] translate-x-[-45%]" style={{ opacity }}>
                  <div className="flex justify-end ">
                  <div className="w-[4rem] h-[4rem] lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl flex justify-center items-center">
                
                  <img className="w-full h-full rounded-xl" src="/src/images/100026.svg" alt="" />
                    </div>
                    </div>
                    <div className="flex justify-center pt-12 ">
                    <div className=" h-[4rem] w-[4rem] lg:w-[5rem] lg:h-[5rem] rounded-xl flex justify-center items-center">
                    <img className="w-full h-full rounded-xl" src="/src/images/10007.svg" alt="" />
                    </div>
                    </div>
                  </div>
                    <div className="w-[calc(100%/6)]  translate-y-[0%] translate-x-[-35%]" style={{ opacity }}>
                    <div className="flex justify-end ">
                    <div className=" h-[4rem] w-[4rem] lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl flex justify-center items-center">
                      <img className="w-full h-full" src="/src/images/100025.svg" alt="" />
                      </div>
                      </div>
                      <div className="flex justify-center pt-12 ">
                      <div className="h-[4rem] w-[4rem] lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl flex justify-center items-center">
                      
                          <img className="w-full h-full " src="/src/images/100010.svg" alt="" />
                      </div>
                      </div>
                    </div>
              <div className="w-[calc(100%/6)]  " style={{ opacity }}>
              <div className="flex justify-end translate-y-[-35%] translate-x-[-30%] ">
              <div className="h-[4rem] w-[4rem] lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl flex justify-center items-center">
                <img className="w-full h-full rounded-xl" src="/src/images/100035.svg" alt="" />
                </div></div>
                <div className="flex justify-center pt-12 translate-y-[-35%] translate-x-[-45%] ">
                <div className="h-[4rem] w-[4rem] lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl flex justify-center items-center">
                <img className="w-full h-full rounded-xl" src="/src/images/22.svg" alt="" />
                </div></div>
              </div>
              <div className="w-[calc(100%/6)] bg-black" style={{ opacity }}>
              <div className="flex justify-end translate-y-[-75%] translate-x-[-75%]">
              <div className="hidden w-[5rem] h-[5rem] bg-[#0f1014] rounded-xl lg:flex justify-center items-center">
                <img className="w-full h-full rounded-xl" src="/src/images/10001.svg" alt="" />
                </div></div>
                <div className="flex justify-end translate-y-[0%] translate-x-[-25%]">
              <div className="h-[4rem] w-[4rem] lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl flex justify-center items-center">
                <img className="w-full h-full rounded-xl" src="/src/images/100031.svg" alt="" />
                </div></div>
                <div className="flex justify-center pt-12 translate-y-[35%] translate-x-[-100%]">
                <div className="hidden lg:w-[5rem] lg:h-[5rem] bg-[#0f1014] rounded-xl lg:flex justify-center items-center">
                <img className="w-full h-full rounded-xl" src="/src/images/100013.svg" alt="" />
                </div></div>
              </div>
            </div>
          </div>
        </div>

      <div className="section2">
        <div className=" max-w-md sm:max-w-xl md:px-12 md:max-w-6xl mx-auto container  py-8 lg:py-32 lg:px-8  ">
          <h1 className="text-xl font-custom font-meduim text-[#47ebeb] pb-3 ">
            Featured Products{" "}
          </h1>
          <h3 className="text-4xl md:text-5xl lg:text-7xl font-custom text-[#FCFCFCFC] font-semibold leading-[1.2]  lg:leading-[70px]">
            Discover Our <br />
            Featured Products
            <br />
            for Optimal Fitness.
          </h3>
          <p className="text-lg md:text-xl font-custom leading-[1.3] lg:leading-[29px] text-[#81859f] font-meduim pt-4 lg:pt-8">
            Explore our curated selection of premium supplements designed to
            optimize your
            <br /> fitness journey, from muscle-building protein blends to
            advanced recovery formulas.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-12 pb-24">
            <div className="bg-[#090910] shadows  px-8 py-4 rounded-[1rem] border-solid border-[1px] border-[#9D9DFF0D]">
              <h1 className="py-2 font-custom font-semibold text-xl  lg:text-[1.6rem] text-white">
                MuscleMax Pro <br className="lg:hidden"/> Protein Powder
              </h1>
              <p className="py-2 text-base leading-[23px] font-custom  text-[#81859f]">
                Packed with essential amino acids and BCAAs, MuscleMax Pro
                supports optimal recovery and growth.
              </p>
              <div className="py-8   ">
                <span className="text-sm font-custom text-[#f5f5f8] font-semibold">
                  learn more
                </span>
              </div>
            </div>
            <div className=" px-8 py-4 rounded-[1rem] border-solid border-[1px] bg-[#090910] shadows border-[#9D9DFF0D] ">
              <h1 className="py-2 font-semibold text-xl lg:text-[1.6rem]  font-custom text-white ">
                RecoverX Post-Workout <br className="lg:hidden"/>Formula
              </h1>
              <p className="py-2 text-base leading-[23px] font-custom  text-[#81859f]">
                Formulated with a perfect blend of carbohydrates and amino
                acids, it helps replenish energy stores and reduces post-workout
                muscle soreness.
              </p>
              <div className="py-2   ">
                <span className="text-sm font-custom text-[#f5f5f8] font-semibold">
                  learn more
                </span>
              </div>
            </div>
            <div className="bg-[#090910] shadows px-8 py-4 rounded-[1rem] border-solid border-[1px] border-[#9D9DFF0D] ">
              <h1 className="py-2 font-semibold font-custom text-xl lg:text-[1.6rem]  text-white ">
                Energize Plus<br className="lg:hidden"/> Pre-Workout Boost
              </h1>
              <p className="py-2 text-base leading-[23px] font-custom font-medium text-[#81859f]">
                A potent pre-workout formula designed to enhance energy levels,
                focus, and endurance, ensuring peak performance in every
                session.
              </p>
              <div className="py-2   ">
                <span className="text-sm font-custom text-[#f5f5f8] font-semibold">
                  learn more
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Brands />

      <div className="container mx-auto py-4  bg-black  select-none  ">
        <div className="max-w-md sm:max-w-xl lg:max-w-6xl mx-auto  lg:  px-8 py-8">
          <div className="py-12 lg:py-24">
            <h2 className=" text-[#6FC6D3] mx-auto w-max text-3xl  md:text-4xl lg:text-5xl font-custom font-semibold">
              Featured Products
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 bg-black">
      {products
        .filter((product) => product.featured === true)
        .slice(0, 6)
        .map((product) => (
          <FeaturedProduct key={product._id} {...product} />
        ))} 
    </div>
    </div>
    </div>
    </>
  );
};

export default FeaturedProducts;
