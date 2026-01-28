import { useState, useEffect } from "react";
import {
   NutritionalSupplement,
  NutiritionalIntegration,
  FeaturedProducts,
  ReturnsOnYourFitness,
  ScalabilityInSupplement,
  Footer2,
  HeroSupplements
} from "../components";
const Supplements = () => {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [height, setHeight] = useState(0);
  const [height1, setHeight1] = useState(0);
  const [height2, setHeight2] = useState(0)
  const handleHeightChange = (newHeight) => setHeight(newHeight);
  const handleHeightChange1 = (newHeight) => setHeight1(newHeight);
  const handleHeightChange2 = (newHeight) => setHeight2(newHeight);
  useEffect(()=>{
    setIsFooterVisible(true);
  },[])
  return (
    <>
    <div style={{ height: `${height1+height+height2-900}px` }} className="relative z-30   ">
 <HeroSupplements onHeightChange={handleHeightChange}/>
    <NutritionalSupplement height={height} onHeightChange1={handleHeightChange1}/>
    <NutiritionalIntegration height1={height1} onHeightChange2={handleHeightChange2}/>

    </div>
    {isFooterVisible && <FeaturedProducts />}

    <ReturnsOnYourFitness/>

    <ScalabilityInSupplement/>
<div className="pt-12">
    <Footer2/>
    </div>
  </>

  )
}

export default Supplements
