
function RatingButton({num,setRating}){
   
function handleClick(num){
 setRating(num)
}

  return(
      <button key={num} type="button" className="bg-secondary-grey w-11 h-11 rounded-full hover:bg-primary
       hover:text-black  focus:bg-secondary-white focus:text-black duration-200" onClick={()=>handleClick(num)}>{num}</button>
  );
}

export default RatingButton