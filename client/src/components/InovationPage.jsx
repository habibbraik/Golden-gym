  /* eslint-disable react/no-unescaped-entities */
  import { useEffect ,  useRef } from "react";

  const InovationPage = ({ onHeightChange }) => {
    const elementRef = useRef(null);

  // useEffect(() => {
  //   const influences = document.querySelectorAll('.influence');
  //   const parentDiv = document.querySelector('.parent-div');
  //   const p = document.querySelector('.p');

  //   influences.forEach((influence, index) => {
  //     const blackSelector = influence.getAttribute('data-black');
  //     const blackDiv = document.querySelector(blackSelector);
  //     const mouseSpaceX = parseInt(influence.getAttribute('data-mouse-space-x')) || 670;
  //     const mouseSpaceY = parseInt(influence.getAttribute('data-mouse-space-y')) || 190;
  //     let isMouseOverBlack = false;
  //     let lastPosition = { x: 0, y: 0 };
  //     const speedFactor = 2;
  //     let fadeOutTimer;

  //     influence.addEventListener('mouseenter', (event) => {
  //       clearTimeout(fadeOutTimer);
  //       blackDiv.style.position = 'absolute';
  //       blackDiv.style.display = 'block';
  //       blackDiv.style.left = '350px';
  //       blackDiv.style.top = '150px';
  //       blackDiv.style.zIndex = '10';
  //       blackDiv.style.opacity = '1';
  //       lastPosition = { x: event.clientX, y: event.clientY };
  //       isMouseOverBlack = false;
  //       influence.style.color = '#FCFCFC';

  //       influences.forEach((otherInfluence, otherIndex) => {
  //         if (otherIndex !== index) {
  //           otherInfluence.style.color = 'element';
  //         }
  //       });
  //     });

  //     influence.addEventListener('mouseleave', () => {
  //       influence.style.color = '#FCFCFC';
  //       influences.forEach((otherInfluence) => {
  //         otherInfluence.style.color = '#252736';
  //       });
  //       if (!isMouseOverBlack) {
  //         fadeOutTimer = setTimeout(() => {
  //           const currentScale = parseFloat(getComputedStyle(blackDiv).transform.split(',')[3]) || 1;
  //           const newScale = currentScale === 1 ? 1 : 0.5;
  //           blackDiv.style.transform = `translate(-25%, -25%) scale(${newScale})`;
  //           blackDiv.style.opacity = '0';
  //           blackDiv.style.zIndex = '0';
  //           blackDiv.style.display = 'none';
  //           isMouseOverBlack = false;
  //         }, 100);
  //       }
  //     });

  //     fadeOutTimer = setTimeout(() => {
  //       blackDiv.style.opacity = '0.3';
  //       blackDiv.style.zIndex = '0';
  //       blackDiv.style.display = 'none';
  //     }, 30);

  //     blackDiv.addEventListener('mouseenter', () => {
  //       clearTimeout(fadeOutTimer);
  //       isMouseOverBlack = true;
  //       blackDiv.style.display = 'block';
  //       blackDiv.style.transition = 'scale 3s ease, 0.5s ease';
  //     });

  //     blackDiv.addEventListener('mouseleave', () => {
  //       if (!isMouseOverBlack) {
  //         fadeOutTimer = setTimeout(() => {
  //           blackDiv.style.transform = 'scale(0.5)';
  //           blackDiv.style.zIndex = '0';
  //           blackDiv.style.display = 'none';
  //         }, 50);
  //         influences.forEach((otherInfluence) => {
  //           otherInfluence.style.color = '#252736';
  //         });
  //       }
  //     });

  //     document.addEventListener('mousemove', (event) => {
  //       if (!isMouseOverBlack && parentDiv.contains(event.target)) {
  //         const mouseX = event.clientX;
  //         const mouseY = event.clientY;
  //         const deltaX = (mouseX - lastPosition.x) / (10 * speedFactor);
  //         const deltaY = (mouseY - lastPosition.y) / (10 * speedFactor);
  //         lastPosition = { x: mouseX, y: mouseY };
  //         const translateXValue = mouseX - blackDiv.offsetWidth / 2 - mouseSpaceX + deltaX;
  //         const translateYValue = mouseY - blackDiv.offsetHeight / 2 - mouseSpaceY + deltaY;
  //         blackDiv.style.transform = `translate(${translateXValue}px, ${translateYValue}px)`;
  //       }
  //     });

  //     parentDiv.addEventListener('mouseleave', () => {
  //       influences.forEach((influence) => {
  //         influence.style.color = '';
  //       });
  //     });
  //   });
  // }, []);



  useEffect(() => {
    function handleResize() {
      if (elementRef.current) {
        const offsetHeight = elementRef.current.offsetHeight;
        const clientHeight = elementRef.current.clientHeight;
        const boundingRect = elementRef.current.getBoundingClientRect();
        const rectHeight = boundingRect.height;

        const height = Math.max(offsetHeight, clientHeight, rectHeight);
        onHeightChange(height);
      }
    }

    handleResize(); // Initial call to set the correct height
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [onHeightChange]);
    return (
      <>

      <div   ref={elementRef}  className="absolute h-fit w-full  z-30 rounded-b-[4rem]    ">



    <div className=" py-4 rounded-b-[3rem] shadowPro px-6  infulence  hidden md:block   ">

    <div className="container mx-auto ">
    <div className=" py-12 max-w-md mx-auto sm:max-w-xl md:max-w-7xl lg:px-8 md:pt-24 lg:max-w-full xl:mr-0 2xl:col-span-2 ">
    <div className=""><h6 className="text-xl text-[#FFB800]  font-custom">Innovation</h6> <h3 className="text-6xl lg:text-7xl font-custom text-[#FCFCFC] font-semibold leading-[70px] letter mt-4  "> Get the training that
<br/>suits you best </h3>
<p className="text-[#81859F] text-xl font-custom mt-4 ">


Introducing a groundbreaking live coaching method tailored for  bodybuilding, judo,<br className="block md:hidden"/> and kickboxing. Our approach combines real-time sessions with  personalized <br className="block md:hidden"/>  expertise, offering a dynamic journey for beginners to advanced athletes. <br className="block md:hidden"/> It's not just workouts;  it's holistic guidance spanning nutrition, technique <br className="block md:hidden"/>   refinement, and ongoing  support—crafted uniquely for each sport.<br className="block md:hidden"/>    Step into a new era of purposeful, specialized coaching.

</p>
</div>
<div className="md:flex justify-between hidden  py-24 transparent">
  <div className=" ">
  <h2 className="text-[#FCFCFC] font-semibold text-[16px] font-custom">A new method.</h2><span className="text-[#81859F] text-[16px] font-custom "> Creators of every kind are <br/> discovering online coaching  .<br/> And wondering how they ever <br/> shot without it.</span>
  </div>

<div >
<div className=" flex w-full justify-between gap-x-24" >
      <div className=" flex w-fit  ">
        <ul className=' flex flex-col  lg:gap-y-2   '>

            <li className="influence w-fit text-5xl  lg:text-6xl cursor-pointer text-[#252736] element font-semibold leading-[80px]  tracking-[-2px] font-custom3 " data-black=".black-1" data-mouse-space-x="560" data-mouse-space-y="290">
            kickboxing
            </li>


            <li className="influence text-5xl  w-fit  lg:text-6xl  cursor-pointer text-[#252736] element font-semibold leading-[80px] tracking-[-2px] font-custom3" data-black=".black-2" data-mouse-space-x="560" data-mouse-space-y="290">
            boxing
            </li>

          <li className="influence w-fit text-5xl  lg:text-6xl  cursor-pointer text-[#252736] element font-semibold leading-[80px] tracking-[-2px] font-custom3" data-black=".black-3" data-mouse-space-x="560" data-mouse-space-y="290">
            bodybulding
            </li>


            <li className="influence text-5xl w-fit lg:text-6xl  cursor-pointer text-[#252736] element font-semibold leading-[80px] tracking-[-2px] px-4 font-custom3" data-black=".black-4" data-mouse-space-x="560" data-mouse-space-y="290">
            judo
            </li>


            <li className="influence text-5xl w-fit lg:text-6xl  cursor-pointer text-[#252736] font-custom3 element font-semibold leading-[80px] tracking-[-2px] " data-black=".black-5" data-mouse-space-x="560" data-mouse-space-y="290">
            Mixed Martial Arts
            </li>

        </ul>
        <div className="black black-1">
          <p className="p" style={{ color: '#fcfcfc', display: 'none' }}>
            “C2C is creating a think tank in your pocket. Your closest collaborators iterate faster.”
          </p>
        </div>
        <div className="black black-2"></div>
        <div className="black black-3"></div>
        <div className="black black-4"></div>
        <div className="black black-5"></div>
      </div>
    </div>




</div>

</div>
 </div>
</div>

</div>

  <div className=" infulence  md:hidden   shadow      py-4    rounded-b-[2rem]  ">
    <div className="container ">
    <div className="max-w-xl px-0 sm:max-w-xl lg:max-w-6xl mx-auto md:max-w-6xl  lg:px-14 py-8">
    <div className=""><h6 className="text-lg text-[#FFB800] font-semibold font-custom">Innovation</h6> <h3 className="text-[2.2rem] font-custom text-[#FCFCFC] leading-[1.1] mt-4 font-semibold ">Cut to the future of <br className="hidden lg:block"/> content creation.</h3><p className="text-[#81859F] text-lg font-custom mt-4 font-medium">Upload takes and photos right from the set, eliminate costly hard drives, and free  your team from the usual production timeline. Editing and retouching can start immediately. Stakeholders are now just a click away. And instead of waiting,post- production can be working in parallel.</p>
    <div className=" py-12 "><h3 className="text-lg text-[#FFB800]   font-custom font-semibold">Adoption</h3><h2 className="text-[#FCFCFC] font-semibold text-[2.2rem]  mt-4 leading-[1.2] font-custom ">It’s love at first<br/> shoot.</h2><h1 className="text-[#81859F] mt-2  text-lg font-custom font-medium ">Creators of every kind are discovering Camera to Cloud.And wondering how they ever shot without it.</h1></div>

</div>

</div> </div>

 </div>




{/* <div className="relative infulence lg:hidden   w-full ">

   <div className="   py-4 rounded-b-[3rem]  shadow px-6  infulence  absolute top-0 w-full   z-[99] ">

    <div className=""><h6 className="text-[18px] text-[#FFB800] font-semibold MF">Innovation</h6> <h3 className="text-[48px]  text-[#FCFCFC] leading-[1.1] mt-4 font-semibold ">Cut to the future of <br/> content creation.</h3><p className="text-[#81859F] text-[18px] MF mt-4 font-medium">Upload takes and photos right from the set, eliminate costly hard drives, and free  your team from the usual production timeline. Editing and retouching can start immediately. Stakeholders are now just a click away. And instead of waiting,post- production can be working in parallel.</p>
    <div className=" py-12 "><h3 className="text-[18px] text-[#FFB800]  MF font-semibold">Adoption</h3><h2 className="text-[#FCFCFC] font-semibold text-[42px] MF">It’s love at first shoot.</h2><span className="text-[#81859F] text-[18px] MF font-medium ">Creators of every kind are discovering Camera to Cloud.And wondering how they ever shot without it.</span></div>

</div>
</div> </div>  */}
{/* <div style={{ display: 'flex',   }}>
      <div className="parent-div  ">
        <ul className='ul  '>
          <li>
            <p className="influence text-[72px] text-[#252736] element font-semibold leading-[80px] tracking-[-2px] MF " data-black=".black-1" data-mouse-space-x="560" data-mouse-space-y="290">
            kickboxing
            </p>
          </li>
          <li>
            <p className="influence text-[72px] text-[#252736] element font-semibold leading-[80px] tracking-[-2px] MF" data-black=".black-2" data-mouse-space-x="560" data-mouse-space-y="290">
            boxing
            </p>
          </li>
          <li>
            <p className="influence text-[72px] text-[#252736] element font-semibold leading-[80px] tracking-[-2px] MF" data-black=".black-3" data-mouse-space-x="560" data-mouse-space-y="290">
            bodybulding
            </p>
          </li>
          <li>
            <p className="influence text-[72px] text-[#252736] element font-semibold leading-[80px] tracking-[-2px] px-4 MF" data-black=".black-4" data-mouse-space-x="560" data-mouse-space-y="290">
            judo
            </p>
          </li>
          <li>
            <p className="influence text-[72px] text-[#252736] element font-semibold leading-[80px] tracking-[-2px] MF" data-black=".black-5" data-mouse-space-x="560" data-mouse-space-y="290">
            Mixed Martial Arts
            </p>
          </li>
        </ul>
        <div className="black black-1">
          <p className="p" style={{ color: '#fcfcfc', display: 'none' }}>
            “C2C is creating a think tank in your pocket. Your closest collaborators iterate faster.”
          </p>
        </div>
        <div className="black black-2"></div>
        <div className="black black-3"></div>
        <div className="black black-4"></div>
        <div className="black black-5"></div>
      </div>
    </div> */}
   </div>
</>

  )
}

export default InovationPage
