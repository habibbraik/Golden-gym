import{
AboutTheGymOwner,
Features ,
Card,
StrengthenYourTeam,
Supplement,
} from '../components'
import { useEffect, useRef} from 'react';
const SupplementShop = ({height,height1,height2,height3,onHeightChange4}) => {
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
        onHeightChange4(calculatedHeight);
      }
    }, 200); // Adjust the debounce delay as needed
  }

  handleResize(); // Initial call to set the correct height
  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, [onHeightChange4]);
  return (
    <div
      ref={elementRef}
      style={{ top: `${(height1 + height+height2+height3)-(530+530+530)}px` }} className=" absolute z-10 w-full  compatibility">
    <Supplement/>



    <Features/>
    <Card/>

       <AboutTheGymOwner/>

      <StrengthenYourTeam/>
    </div>
  )
}

export default SupplementShop
