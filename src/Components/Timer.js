import React,{useState , useEffect} from 'react'

const Timer = ({setTimeOut,questionNumber}) => { /* recieve these props*/
 const[timer,seTimer]=useState(30);

 useEffect(() => {
   if(timer===0) return setTimeOut(true);
   const interval =setInterval(() => {
        seTimer((prev) => prev - 1); // decrease by one second
   }, 1000);

   return () =>clearInterval(interval);
 }, [timer , setTimeOut]); // use effect will run on each second reduced

   useEffect(() => {
     seTimer(30);  /*as New question , set the timer again to 30 seconds*/
   },[questionNumber]) ; /*pass dependency as questionNumber*/

    return timer; 
};

export default Timer;



