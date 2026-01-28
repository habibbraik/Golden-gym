import { useState,useEffect } from "react";
const ShareYourFitness = () => {
  const [scrollPosition, setScrollPosition] = useState(0)
  // const [lastVisiblePixels, setLastVisiblePixels] = useState<number>(0);
  
  useEffect(() => {
    let ticking = false
  
    const updateScrollPosition = () => {
      setScrollPosition(window.scrollY)
  
      // eslint-disable-next-line no-unused-vars
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      
  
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
  
  const [opacity, setOpacity] = useState(1)
  // const StickyScroll = () => {
  //   const [activeBox, setActiveBox] = useState('box1');
  // }
  const handleScroll = () => {
    const scrollPosition = window.pageYOffset
    const customContainer = document.querySelector(".custom-container")
    const customStickyBox = document.querySelector(".custom-sticky-box")
  
    if (customContainer && customStickyBox) {
      if (scrollPosition > customContainer.offsetTop) {
        const newOpacity = 1 - (scrollPosition - customContainer.offsetTop) / 700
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
  return (
    <div className="relative z-[-1  ] h-[220vh] custom-container  bottom-[370px] ">

  
    <div className="  stickyOpacity   custom-sticky-box    top-[10.8rem]" id="customStickyBox" ><div className=" grid grid-cols-6 gap-3 px-12"><div className=" main3" style={{ opacity }}></div><div className=" bg-white main4" style={{ opacity }}></div><div className=" bg-white main5" style={{ opacity }}></div><div className=" bg-white main6" style={{ opacity }}></div><div className=" bg-white main7" style={{ opacity }}></div><div className=" bg-white main8" style={{ opacity }}></div><div></div><div></div><div className=" bg-white main9" style={{ opacity }}></div><div className=" bg-white main10" style={{ opacity }}></div></div></div></div> 
  )
}

export default ShareYourFitness
