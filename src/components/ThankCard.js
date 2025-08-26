
import thankIcon from '../images/thank-icon.svg'


export default function ThankCard({rating}){


return(
    <div className="bg-secondary-mediumGrey w-[26.25rem] h-[27rem]  rounded-3xl p-7 flex  flex-col items-center  " >
    <div className="flex justify-center pt-4 ">
        <img src={thankIcon} alt="thank icon"/>
    </div>
    
    
        <p className="mt-8 bg-secondary-grey w-[12.875rem] h-9 flex justify-center items-center text-primary rounded-3xl ">You selected {rating} out of 5</p>
    
   
   <div className="text-center mt-10"  >
    <h2 className="font-bold  text-3xl">Thank You!</h2>

    <p className="mt-3 text-secondary-lightGrey"> We appreciate you taking the time to give a rating. If you ever need more support, 
  don’t hesitate to get in touch!</p>
    </div>
</div>
);



}