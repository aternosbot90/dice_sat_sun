// document.querySelector("#nav").addEventListener("click", function(){
//        alert("clicked")
// })

// document.querySelector("ul").addEventListener('click', function(e){
//     e.target.classList.toggle('lt') 
// })

// let btn = document.querySelector("button")
// let a = document.querySelector(".a")
// let b = document.querySelector(".b")
// let c = document.querySelector(".c")

// btn.addEventListener('click', function(){
//       console.log("btn is clicked");
// })

// c.addEventListener('click', function(){
//       console.log("c is clicked");
// })

// b.addEventListener('click', function(){
//       console.log("b is clicked");
// })

// a.addEventListener('click', function(){
//       console.log("a is clicked");
// },true)

//jab bhi aap click karte ho ya koi bhi event raise karte ho to aapka jo event flow do phases mein chalta hai:-

//phase 1: event top level element se neeche ki taraf aayega
//phase 2: event raised element se parent ki taraf jaayega


// let inp = document.querySelector("input")
// let span = document.querySelector("span")

// inp.addEventListener("input", function(){
//       let left  = 20 - inp.value.length
//       if(left < 0){
//             span.textContent = left;
//             span.style.color = "red";
//       }
//       else if(left < 15){
//             span.textContent = left;
//             span.style.color = "orange";
//       }
//       else{
//             span.textContent = left;
//             span.style.color = "green";
//       }
// })

let nam = document.querySelector("#name")
let form  = document.querySelector("form")
let hide = document.querySelector("#hide")

form.addEventListener("submit", function(e){
      e.preventDefault();

      if(nam.value.length <= 2){
            hide.style.display = "inline";
      }
      else{
            hide.style.display = "none";
      }
})



