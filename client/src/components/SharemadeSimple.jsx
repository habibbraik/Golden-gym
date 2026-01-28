import { useEffect, useState, useRef } from "react";
import { Boxes } from "./Boxes";

const SharemadeSimple = ({ height, onHeightChange1 }) => {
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

          const calculatedHeight = Math.max(offsetHeight, clientHeight, rectHeight);
          onHeightChange1(calculatedHeight);
        }
      }, 200); // Adjust the debounce delay as needed
    }

    handleResize(); // Initial call to set the correct height
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [onHeightChange1]);


  return (
    <div
      ref={elementRef}
      style={{ top: `${height-530}px` }}
      className="compatibility absolute  z-20 bgg w-full rounded-b-[4rem]"
    >
      {/* Your content here */}
      <div>
        <div className="relative lg:w-max lg:mx-auto h-[120vh]  xs:h-[180vh] md:h-[180vh] lg:h-[180vh] ">
          <div className="sticky z-[99]">

            <h6 className="text-lg md:text-xl text-[#FFB800] font-custom text-center leading-3 lg:mb-4">
              Share made simple
            </h6>
            <p className="text-[#FCFCFC] text-[2rem] xs:text-[2.4rem]  mt-2 md:text-5xl lg:text-7xl font-custom text-center font-semibold leading-[1.1] lg:leading-[70px] lg:mb-4 ">
              Share here, there,<br /> everywhere.
            </p>
            <div className="w-max mx-auto">
            <p className="text-sm xs:text-base  max-w-xs xs:max-w-md lg:max-w-3xl font-custom md:text-xl text-[#81859F] text-center mt-2 md:max-w-xl">
              Simplify online coaching with easy sharing, personalized presentations, and seamless communication, reflecting your unique fitness journey.
            </p>
            </div>

          </div>
        </div>
      </div>

      <div className="overflow-hidden shadowPro rounded-b-[4rem]">
        <Boxes />
      </div>
    </div>
  );
}

export default SharemadeSimple;
