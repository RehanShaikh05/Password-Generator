// alert("")
const inputSlider = document.querySelector("[data-lengthSlider]");

const lengthDisplay = document.querySelector("[data-lengthNumber]");

const passwordDisplay = document.querySelector("[data-passwordDisplay]");

const copyBtn = document.querySelector("[data-copy]");

const copyMsg = document.querySelector("[data-copyMsg]");

const upper = document.querySelector("#Up");

const lower = document.querySelector("#Lc");

const number = document.querySelector("#No");

const special = document.querySelector("#Sp"); 

const indicator = document.querySelector("[data-indicator]");

const generateBtn = document.querySelector(".GenBtn");

const allCheckBox = document.querySelectorAll("input[type=checkbox]");

const symbols = '~!@#$%^&*()_+|}{:"<>?,./][\';`';

let password = "";
let passwordLength = "8";
let checkCount= 0;

// Sets Password Length
handleSlider();

setIndicator("#ccc");

function handleSlider(){
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
    const min = inputSlider.min;
    const max = inputSlider.max;
    inputSlider.style.backgroundSize = ((passwordLength - min)*100/(max - min)) + "% 100%"; 
}

function setIndicator(color){
    indicator.style.backgroundColor = color;
    indicator.style.boxShadow = `0px 0px 25px 5px ${color}`;
}
  
function getRndInteger(min,max) {
    return Math.floor( Math.random() * ( max - min ) ) + min;
}

function generateRandomNumber(){
    return getRndInteger(0,9);
}

function generateLowerCase(){
    return String.fromCharCode(getRndInteger(97,123));
}

function generateUpperCase(){
    return String.fromCharCode(getRndInteger(65,91));
}

function generateSymbol(){
    const randNum = getRndInteger(0,symbols.length);
    return symbols.charAt(randNum);
}


function calcStrength(){
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;

    if(upper.checked){
        hasUpper = true;
    }

    if(lower.checked){
        hasLower = true;
    }

    if(number.checked) hasNum = true;

    if(special.checked) { hasSym = true; }

    if(hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
        setIndicator ("#0f0");    
    }
    else if(
        (hasLower || hasUpper) &&
        (hasNum || hasSym) &&
        passwordLength >= 6
    ) {
        setIndicator("#ff0");
    }
    else{
        setIndicator("#f00");
    }
}

async function copyContent (){
    try{

        // this method is used to copy text from clipboard

        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "Copied"
    }
    catch(e){
        copyMsg.innerText = "Failed";
    }

    // to make copy span visible
    copyMsg.classList.add("active");

    setTimeout( () => {
        copyMsg.classList.remove("active");
    },2000);

}

function shufflePassword(array){
    // Algorithm fisher yeast method For Shuffle Array

    for(let i = array.length-1; i>0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    let str = "";
    array.forEach((el) => (str += el));
    return str;
}

function handleCheckBoxChange(){
    checkCount = 0;
    allCheckBox.forEach( (checkbox) => {
        if(checkbox.checked)    
            checkCount++ ;
    });

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider(); 
    }
}

allCheckBox.forEach( (checkbox) => {
    checkbox.addEventListener('change',handleCheckBoxChange);
})

inputSlider.addEventListener('input', (e) => {
    passwordLength = e.target.value;
    handleSlider();
})

copyBtn.addEventListener("click", () => {
    // if Any data is Pressent then Copy 
    // Or if(password.length>0)
    if(passwordDisplay.value){

        // Default Fun For Copy Content
        copyContent();
    }
    else{
        alert("Please Generate PassWord First");
    }
})

generateBtn.addEventListener("click", () => {

    // None of The Checkbox IS Selected
    if(checkCount == 0) {
        alert("Please Select at Least One CheckBox !");
        return;
    }

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }

    // Remove Old paas
    password ="";

    let funArr = [];
    
    if(upper.checked){
        funArr.push(generateUpperCase);
    }
    if(lower.checked){
        funArr.push(generateLowerCase);
    }
    if(number.checked){
        funArr.push(generateRandomNumber);
    }
    if(special.checked){
        funArr.push(generateSymbol);
    }

    for(let i =0; i<funArr.length; i++){
        password += funArr[i] ();
    }


    // remaining Addition

    for(let i=0; i<passwordLength-funArr.length; i++){
        let randIndex = getRndInteger(0,funArr.length);
        password += funArr[randIndex]();
    }

    /// Shuffle THe Pass

    password = shufflePassword(Array.from(password))

    passwordDisplay.value = password;

    calcStrength();
})