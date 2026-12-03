console.log("JavaScript connected successfully!");
let amountInput =document.getElementById("amount");
let fromCurrency = document.getElementById("fromCurrency");
let toCurrency = document.getElementById("toCurrency");
let swapButton =document.getElementById("swap");
let convertButton = document.getElementById("convert");
let result = document.getElementById("result");
let rate = document.getElementById("rate");
console.log(convertButton);

let exchangeRates ={
    INR:1,
    USD:0.0112,
    EUR:0.0103,
    GBP:0.0088,
    JPY:1.70
};
convertButton.addEventListener("click",function(){
    let amount = Number(amountInput.value);
    let from = fromCurrency.value;
    let to = toCurrency.value;
    
    if(amountInput.value.trim() === "" || !Number.isFinite(amount) || amount <= 0){
        result.innerText = "Please enter a valid amount";
        rate.innerText= "";
        return;
    }
    let fromRate = exchangeRates[from];
    let toRate= exchangeRates[to];
    let amountInINR = amount/fromRate;
    let convertedAmount = amountInINR * toRate;
    let exchangeRate = toRate/fromRate;
    
    result.innerText = new Intl.NumberFormat("en-IN",{
        style:"currency",
        currency:to,
        maximumFractionDigits:2
    }).format(convertedAmount);
    
    rate.innerText = "1 "+from+"="+exchangeRate.toFixed(4) + " "+to;
    });
    swapButton.addEventListener("click",function(){
        let temp = fromCurrency.value;
        fromCurrency.value = toCurrency.value;
        toCurrency.value = temp;
    
    result.innerText= "Converted Amount";
    rate.innerText = " ";
});