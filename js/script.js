const switchButtonToggler = document.getElementById("switch-button-toggler");
const mode = document.getElementById("mode");
const heading = document.getElementsByTagName("h1")[0];
const otpInputList = document.getElementsByClassName("otp-input-list")[0];
const otpValidation = document.getElementsByClassName("otp-validation")[0];

let ourOtp = "";
let dynamicOtpCode;
let optTime = 15;
let timerId;

function themeChange () {

    const root = document.querySelector(":root");
    const rootStyle = getComputedStyle(root);
    const themeBg = rootStyle.getPropertyValue("--theme-bg").trim();

    if (themeBg === "#e0e0e0") {
        root.style.setProperty("--theme-bg", "#212121");
        root.style.setProperty("--theme-text","white");

        mode.textContent = "Light Mode";

        mode.style.color = "lightblue";
        heading.style.color = "green";
    } 

    else {

        root.style.setProperty("--theme-bg", "#e0e0e0");
        root.style.setProperty("--theme-text","black");

        mode.textContent = "Dark Mode";

        mode.style.color = "black";
        heading.style.color = "black";
    }
};


const inputOtp = (e) =>{
    const currentElement = e.target;
    const currentValue = currentElement.value;
    const nextChild = currentElement.nextElementSibling;

    if (isNaN(currentValue)) {
        currentElement.value = "";
        return;
    }

    if(nextChild){
        nextChild.focus();
    }

    ourOtp = ourOtp + currentValue;
};

function generateOtp(){
    return Math.floor(1000 + Math.random()*9000);
};

function otpSuccess(){
    clearInterval(timerId);
    otpValidation.classList.remove("fail");
    otpValidation.classList.add("success");
    otpValidation.innerText = "OTP Has Been Validate Successfully!";

    const expireText = document.querySelector(".expire-text");
    expireText.style.visibility = "hidden";
};

function otpFail(){
    clearInterval(timerId);
    otpValidation.classList.remove("success");
    otpValidation.classList.add("fail");
    otpValidation.innerText = "OTP Does not Match!";

    const expireText = document.querySelector(".expire-text");
    expireText.style.visibility = "hidden";
};

function validateOtp(){
    return dynamicOtpCode === Number(ourOtp);
}

function checkOtp(e){
    inputOtp(e);

    if(ourOtp.length === 4){
        const result = validateOtp();
        if(result){
            otpSuccess();
        }
        else{
            otpFail();
        }
    }
};

function displayOtp() {
    const generateOtpContent = document.getElementsByClassName("generate-otp-content")[0];
    dynamicOtpCode = generateOtp();

    timerId = setInterval(()=>{
        if(optTime<1){
            dynamicOtpCode = null;
            return clearInterval(timerId);
        }
        optTime = optTime - 1;
        
        generateOtpContent.innerHTML = `
            <div class="code">Our OTP Code is ${dynamicOtpCode}</div>

            <div class="reset-button" onClick = "reset()">
                <button type="submit">Reset</button>
            </div>

            <div class="expire-text">
                <p>Expires in ${optTime}s</p>
            </div> `
    },1000);
};

function reset(){
    const generateOtpContent = document.querySelector(".generate-otp-content");
    clearInterval(timerId);
    dynamicOtpCode = null;
    ourOtp = "";
    optTime = 15;
    const inputs = otpInputList.querySelectorAll("input");
    inputs.forEach((input)=>{
        input.value = "";
    });
    otpValidation.innerText = "";
    otpInputList.classList.remove("fail","success");
    generateOtpContent.innerHTML = "Loading...";
    setTimeout(displayOtp, 1000);
};

switchButtonToggler.addEventListener("click", themeChange);

otpInputList.addEventListener("input", checkOtp);

setTimeout(displayOtp, 1000);