import { Footer, HeroCoaching } from "../components";
// import { useLocation } from "react-router-dom";
import Catigories from "../components/Catigories";
import NewEraInOnlineCoaching from "../components/NewEraInOnlineCoaching";
import { ElevateYourEvolution,SupportAndServices,QandA,Scalability,AllPlanDetails,FrequentlyAskedQuestions } from '../components'
const Coaching = () => {
  console.log("Coaching component is rendered");

  return (
    <>

 <HeroCoaching/>
 <NewEraInOnlineCoaching/>
 <Catigories/>
 <ElevateYourEvolution/>
<SupportAndServices/>
 <QandA/>
 <Scalability/>
 <AllPlanDetails/>
<FrequentlyAskedQuestions/> 
<Footer/>
</>
  )
}

export default Coaching
