import startIcon from '../images/start-icon.svg'
import RatingButton from './RatingButton'
import SubmitButton from './SubmitButton'

export default function RatingCard({setStage,rating,setRating}){

function handleSubmit(e){
e.preventDefault()
//if(rating===null)
//  return alert("sxasx")
setStage("thank")
}

 const numbers=[1,2,3,4,5]

return(
    <div className=" w-[20.5rem] sm:w-[26.25rem] h-[25.9rem] sm:h-[24.5rem]   bg-secondary-mediumGrey  rounded-2xl p-7 sm:rounded-3xl" >
        
        <div className="   w-10 h-10 flex justify-center items-center rounded-full bg-secondary-grey " ><img src={startIcon} alt="starIcon "  className="h-4 w-4"/></div>
        
        <h1 className="mt-9 font-bold text-2xl" >How did we do?</h1>

        <p className="mt-3 text-secondary-lightGrey ">Please let us know we did with your support request. All feedback is appreciated to help us improve our offering!</p>

        <form onSubmit={(e)=>handleSubmit(e)}>
         <div className="mt-5 flex justify-between mb-5 text-secondary-lightGrey" >
            {
            numbers.map((num)=>{
                return <RatingButton setRating={setRating} num={num}/>  
           })
              }
         </div>
         
         <SubmitButton rating={rating} />
        </form>

    </div>   
);



}



