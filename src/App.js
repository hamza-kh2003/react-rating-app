import RatingCard from "./components/RatingCard";
import ThankCard from "./components/ThankCard";
import  {useState}  from "react";
import './index.css'




function App() {

  const [rating,setRating]=useState(null)
  const [stage,setStage]=useState("rating")
  

  return (
    <div className="h-screen w-screen bg-secondary-darkGrey text-secondary-white flex justify-center items-center" >
     
     {stage==="rating"?<RatingCard  rating={rating} setRating={setRating} setStage={setStage}/>
     :<ThankCard rating={rating}/>}
    
    
    </div>
  );
}

export default App;
