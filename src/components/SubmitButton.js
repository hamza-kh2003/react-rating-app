
function SubmitButton({rating}){
    
function validRating(){
return rating!==null
}

return(
 <button  type="submit"  disabled={!validRating()} 
 className="w-full bg-primary rounded-3xl text-black h-12 font-bold mt-2
  hover:bg-secondary-white hover:cursor-pointer duration-300  
   disabled:bg-gray-500  disabled:cursor-not-allowed ">S U B M I T</button> 
);
}



export default SubmitButton