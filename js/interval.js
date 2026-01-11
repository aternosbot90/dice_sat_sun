// let out = setTimeout(function(){
//     console.log("hey");
    
// },1000)

// let int = setInterval(function(){
//     console.log("hello");
    
// },2000)

// setTimeout(function(){
//     clearInterval(int)
// },4000)

let h1  = document.querySelector("h1");
let count = 10;

let num = setInterval(function(){
    if(count >= 1){
        h1.textContent = count;
        count--;
    }
    
    else{
        clearInterval(num);
        h1.textContent = "happy new year"
        h1.style.color = "yellowgreen"
    }
},1000)