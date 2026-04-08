let submit = document.getElementById("sbm")
let from1 = document.getElementById("from1")
let to1 = document.getElementById("to1")
inputBox = document.getElementById("inputBox")
let img1 = document.getElementById("img1")
let img2 = document.getElementById("img2")




URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json"
let subhash={};
let values=0;
fetch(URL)
.then((respose)=>{
    return respose.json()
})
.then((data)=>{
    console.log(data);
    subhash = data.usd;
    console.log("fetching data has done");
    loadNextThings();
})

const showFlags = (flag_name)=>{
    return `https://flagsapi.com/${flag_name}/shiny/64.png`
}
img1.src = "https://flagsapi.com/US/shiny/64.png"
img2.src = "https://flagsapi.com/US/shiny/64.png"
function loadNextThings(){

    const exchanger = (from,to,value)=>{
        let exchange_rate = (subhash[(to.toLowerCase())])/(subhash[(from.toLowerCase())]);
        return value*exchange_rate;
    }
    submit.addEventListener("click",()=>{
        values = exchanger(from1.value,to1.value,inputBox.value)
        console.log(from1);
        console.log(to1);
        document.getElementById("result").innerText = values.toFixed(2);
        
    })

    from1.addEventListener("change",()=>{
        
        img1.src = showFlags(((from1.value).slice(0,-1)))
    })
    to1.addEventListener("change",()=>{
        
        img2.src = showFlags(((to1.value).slice(0,-1)))
    })
    
}

