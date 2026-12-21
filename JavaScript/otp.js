let count = 0;

let intervalId = setInterval(() => {
    count++;

    let otp = Math.floor(100000 + Math.random() * 900000);

    console.log("OTP " + count + " : " + otp);

    if (count === 8) {
        clearInterval(intervalId);
        console.log("OTP Generation Completed");
    }

}, 1000);