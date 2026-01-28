import { useEffect, useState, useRef } from "react";
const Catigories = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const elementRef = useRef(null);
  const resizeTimeoutRef = useRef(null);

  const [isScrolled1, setIsScrolled1] = useState(false);
  const [isScrolled2, setIsScrolled2] = useState(false);
  const [isScrolled3, setIsScrolled3] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const targetElement1 = document.getElementById("scrollTarget");
      const targetElement2 = document.getElementById("scrollTarget1");
      const targetElement3 = document.getElementById("scrollTarget2");

      if (targetElement1) {
        const topPosition1 = targetElement1.getBoundingClientRect().top + 500;
        setIsScrolled1(topPosition1 < window.innerHeight);
      }

      if (targetElement2) {
        const topPosition2 = targetElement2.getBoundingClientRect().top + 500;
        setIsScrolled2(topPosition2 < window.innerHeight);
      }
      if (targetElement3) {
        const topPosition3 = targetElement3.getBoundingClientRect().top + 500;
        setIsScrolled3(topPosition3 < window.innerHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  useEffect(() => {
    let ticking = false;

    const updateScrollPosition = () => {
      setScrollPosition(window.scrollY);
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollPosition();
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className="bg-black container">
      <div className="  md:px-12 lg:px-0 py-8 lg:py-24 max-w-md mx-auto sm:max-w-xl md:max-w-7xl   lg:max-w-full xl:mr-0 2xl:col-span-2 ">
        <div className=" w-full lg:hidden  rounded-[2rem] border border-solid border-[#BDBDF410]  card2  z-[1] shadow">
          <div className="   h-full w-full ">
            <img
              className={`  shadow-xl block h-[20rem] md:h-[35rem] object-cover object-center  w-full lg:hidden rounded-[2rem] `}
              src="/src/images/How Should a Mouthguard Fit_.jpg"
            />
          </div>
        </div>
        <div className="flex  justify-between items-center   ">
          <div className="bg-black py-8 lg:py-7  ">
            <h3 className="text-[#FCFCFC] text-xl lg:text-[1.625rem] mb-4 leading-[30px] font-custom font-semibold ">
              Dive into the World <br className="block" />
              of Kickboxing
            </h3>
            <h6 className="text-base text-[#FCFCFC] mb-2 font-custom font-semibold">
              Precision Strikes
            </h6>
            <p className="text-base text-[#81859F] mb-3  font-custom font-[500]">
              Master precision strikes in kickboxing,{" "}
              <br className="hidden md:block" />
              unveiling the artistry of combat for a full-body
              <br className="hidden md:block" /> workout that fortifies core
              strength
              <br className="hidden md:block" /> and enhances flexibility.
            </p>
            <h6 className="text-[16px] text-[#FCFCFC]  font-custom font-semibold">
              Mental and Physical Fortitude
            </h6>
            <p className=" text-base text-[#81859F]  font-custom font-[500]">
              Kickboxing cultivates mental resilience,
              <br className="hidden md:block" /> pushing your limits in each
              session <br className="hidden md:block" /> to foster discipline,
              focus, and heightened <br className="hidden md:block" />
              self-confidence beyond physical prowess.
            </p>
            <h6 className="text-base text-[#FCFCFC] mt-4  font-custom font-semibold">
              Tailored Progression
            </h6>
            <p className="text-base text-[#81859F]  font-custom font-[500]">
              Customize your kickboxing journey, catering{" "}
              <br className="hidden md:block" /> to fitness levels and personal
              goals.
            </p>
            <h6 className="text-base text-[#FCFCFC] mt-4 font-custom font-semibold">
              Join the Kickboxing Revolution
            </h6>
          </div>
          <div
            id="scrollTarget"
            className="h-[527.47px] w-[521.68px] hidden lg:block  rounded-[2rem] border border-solid border-[#BDBDF410]  card2 img card2 image-container z-[1] shadow"
          >
            <div className="image-container h-full">
              <img
                className={`h-[120vh] xl:h-auto w-full transition-transform duration-[1s] ${
                  isScrolled1 ? " translate-y-[-10%]  " : ""
                }`}
                src="/src/images/How Should a Mouthguard Fit_.jpg"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className=" w-full lg:hidden  rounded-[2rem] border border-solid border-[#BDBDF410]  card3  z-[1] shadow">
          <div className="   h-full w-full ">
            <img
              className={`  shadow-xl block  h-[20rem] object-cover  object-end w-full lg:hidden rounded-[2rem] md:h-[35rem] `}
              src="src/images/pexels-annushka-ahuja-7991683.jpg"
            />
          </div>
        </div>
        <div className="flex justify-between lg:pt-32 pb-0">
          <div
            id="scrollTarget1"
            className="h-[527.47px] w-[521.68px] hidden lg:block  rounded-[2rem] border  border-solid border-[#BDBDF410] card3 img card3 image-container z-[1] shadow"
          >
            <div className="image-container h-full">
              <img
                className={`h-[120vh] xl:h-full w-full transition-transform duration-[1s] ${
                  isScrolled2 ? " translate-y-[-10%] xl:translate-y-[0%]  " : ""
                }`}
                src="src/images/pexels-annushka-ahuja-7991683.jpg"
                alt=""
              />
            </div>
          </div>

          <div className="bg-black py-8   lg:py-14">
            <h3 className="text-[#FCFCFC] text-xl lg:text-[1.625rem] mb-6 leading-[30px] font-custom font-semibold">
              Dive into the World of MMA
            </h3>
            <h6 className="text-base text-[#FCFCFC] mb-2 font-custom font-semibold">
              Dynamic Martial Arts Fusion
            </h6>
            <p className="text-base text-[#81859F] mb-3  font-custom font-[500]">
              Keep your assets backed up — all in one place
              <br className="hidden md:block" />
              for easy collaboration and review.
            </p>
            <h6 className="text-base text-[#FCFCFC] mb-2 font-custom font-semibold">
              Versatile Combat Skills
            </h6>
            <p className="text-base text-[#81859F]  font-custom font-[500]">
              MMA emphasizes versatility, allowing practitioners{" "}
              <br className="hidden md:block" />
              to adapt their skills to different fighting scenarios,
              <br className="hidden md:block" /> creating a well-rounded and
              effective approach to combat
            </p>
            <h6 className="text-base text-[#FCFCFC] mt-4  font-custom font-semibold">
              Full-Body Conditioning
            </h6>
            <p className="text-base text-[#81859F] mb-3  font-custom font-[500]">
              Engage in rigorous training that not only
              <br className="hidden md:block" /> enhances physical strength and
              endurance but also
              <br className="hidden md:block" /> hones mental resilience,
              strategic
              <br className="hidden md:block" /> thinking, and quick
              decision-making.
            </p>
          </div>
        </div>
        <div className=" w-full lg:hidden  rounded-[2rem] border border-solid border-[#BDBDF410]  card5  z-[1] shadow">
          <div className="   h-full w-full ">
            <img
              className={`  shadow-xl block   h-[20rem]  object-cover  object-end w-full lg:hidden rounded-[2rem] md:h-[35rem] `}
              src="src/images/téléchargement (4).jpg"
            />
          </div>
        </div>
        <div className="flex justify-between items-center lg:pt-32 ">
          <div id="scrollTarget2" className="bg-black py-8 lg:py-7 ">
            <h3 className="text-[#FCFCFC] text-xl lg:text-[1.625rem] mb-4 leading-[30px] font-custom font-semibold ">
              Enhanced Training Dynamics
            </h3>
            <h6 className="text-base text-[#FCFCFC] mb-2  font-custom font-semibold"></h6>
            <p className="text-base text-[#81859F] mb-3 font-custom font-[500] ">
              Experience the dynamic artistry of boxing,
              <br className="hidden md:block" /> a captivating combat sport that
              combines agility,
              <br className="hidden md:block" /> precision, and strategy in the
              ring.
            </p>
            <h6 className="text-base text-[#FCFCFC] mb-2 font-custom font-semibold">
              Physical Mastery
            </h6>
            <p className="text-base text-[#81859F]  font-custom font-[500]">
              Undergo rigorous training that not{" "}
              <br className="hidden md:block" /> only strengthens your physical
              attributes <br className="hidden md:block" />
              but also hones reflexes, coordination,
              <br className="hidden md:block" />
              and cardiovascular fitness to perfection.
            </p>
            <h6 className="text-base text-[#FCFCFC] mb-2 font-custom font-semibold">
              Strategic Artistry
            </h6>
            <p className="text-base text-[#81859F]  font-custom font-[500]">
              Master the artful techniques of striking,
              <br className="hidden md:block" /> footwork, and defensive
              maneuvers, crafting
              <br className="hidden md:block" /> a foundation for a
              comprehensive and effective <br className="hidden md:block" />
              boxing style.
            </p>
            <h6 className="text-base text-[#FCFCFC] mt-4  font-custom font-semibold">
              Ring-Ready Confidence
            </h6>
            <p className="text-base text-[#81859F]  font-custom font-[500]">
              Equip yourself with the skills and confidence{" "}
              <br className="hidden md:block" /> needed for the boxing ring,
              where every punch <br className="hidden md:block" /> becomes a
              testament to your dedication and{" "}
              <br className="hidden md:block" /> mastery of this timeless combat
              art.
            </p>
          </div>

          <div className="h-[527.47px] w-[521.68px] hidden lg:block   rounded-[2rem]   card5 img card5  image-container z-[1] shadow     border border-solid border-[#BDBDF410]">
            <div className="image-container h-full">
              <img
                className={`h-[120vh] xl:h-auto w-full transition-transform duration-[1s] ${
                  isScrolled3 ? " translate-y-[-10%]  " : ""
                }`}
                src="src/images/téléchargement (4).jpg"
                alt=""
              />
            </div>

        </div>
        </div>
        {/* <div className="relative  ">
     <div className=" pt-12  lg:pt-64 flex flex-col "><div className="  card90 img card90 image-container z-[1] shadow   bg-[#9D9DFF0D]"><div className="image-container h-full  "><img className="absolute w-full   h-[20rem] " src="/src/images/gants-boxe-se-trouvant-anneau-vide_1303-18928 1.png" alt="" />

     </div>
         </div>
         </div>
         </div> */}
        <div className=" py-20 lg:py-48">
          <div className="    relative cr card90 before:opacity-35 w-full bg-black  z-10 border border-solid border-[#BDBDF41A]  rounded-[2rem] after:absolute after:z-[0]  after:top-0 after:bottom-0 after:left-0 after:right-0  after:content-[''] after:w-full  after:bg-cover after:bg-center after:bg-no-repeat after:opacity-[60%]  ">
            <div className=" relative z-10 ">
              <div className=" px-4 py-16 lg:py-20 max-w-full lg:px-24 sm:max-w-xl md:max-w-7xl   lg:max-w-7xl   xl:mr-0 2xl:col-span-2 ">
                <p className="text-lg md:text-[1.8rem] lg:text-[2rem] text-white font-custom lg:leading-[50px]   ">
                  “Experience a transformative fitness journey with MF, offering
                  tailored coaching for all levels. Master precision strikes in
                  Kickboxing, fostering mental resilience beyond physical
                  prowess. Engage in dynamic martial arts fusion with versatile
                  skills in MMA.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  
    </div>
  );
};

export default Catigories;
