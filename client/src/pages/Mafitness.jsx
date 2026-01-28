import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Hero,
  InovationPage,
  SharemadeSimple,
  InsideTheGym,
  Conveninence,
  SupplementShop,
  Footer,
  Loading
} from "../components";
import { useUserContext } from "../context/userContext";

const Mafitness = () => {
  const { pathname } = useLocation();
  const [height, setHeight] = useState(0);
  const [height1, setHeight1] = useState(0);
  const [height2, setHeight2] = useState(0);
  const [height3, setHeight3] = useState(0);
  const [height4, setHeight4] = useState(0);
  const [totalHeight, setTotalHeight] = useState(0);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  const handleHeightChange = (newHeight) => setHeight(newHeight);
  const handleHeightChange1 = (newHeight) => setHeight1(newHeight);
  const handleHeightChange2 = (newHeight) => setHeight2(newHeight);
  const handleHeightChange3 = (newHeight) => setHeight3(newHeight);
  const handleHeightChange4 = (newHeight) => setHeight4(newHeight);

  useEffect(() => {
    const updatedTotalHeight = height + height1 + height2 + height3 + height4 - (530 + 530 + 530 + 30);
    setTotalHeight(updatedTotalHeight);

    setIsFooterVisible(updatedTotalHeight > 0);
  }, [height, height1, height2, height3, height4]);

  return (
    <>
      <Hero />
      <div
        style={{ minHeight: `${totalHeight + 230}px` }}
        className={`relative z-50 bg-black ${totalHeight > 0 ? 'content-ready ' : ''}`}
      >

        <InovationPage onHeightChange={handleHeightChange} />

        <div className={isFooterVisible ? "opacity-100" : "opacity-0"}>
          <SharemadeSimple height={height} onHeightChange1={handleHeightChange1} />
        </div>

        {isFooterVisible && <InsideTheGym height1={height1} height={height} onHeightChange2={handleHeightChange2} />}
        {isFooterVisible && <Conveninence height1={height1} height={height} height2={height2} onHeightChange3={handleHeightChange3} />}
        {isFooterVisible && <SupplementShop height1={height1} height={height} height2={height2} height3={height3} onHeightChange4={handleHeightChange4} />}
      </div>
      {isFooterVisible && <Footer />}
    </>
  );
};

export default Mafitness;
