let count=0;
let intervalId=setInterval(()=>{
    count++
    console.log("set Interval Executing");
    console.log("Count:",count);
    if(count===5){
        clearInterval(intervalId)
    }
},2000)