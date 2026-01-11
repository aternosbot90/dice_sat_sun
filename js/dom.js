//DOM[Document object model]

//dom manipulation
//html se element select karna
//text badalna
//html badalna
//css badalna
//attribute
//event listners

   // selector:-

//    let head = document.querySelectorAll(".head")
        // let head = document.getElementById("head");
        
        // head.innerText = "slected Dom";
        // head.innerHTML        // change the text in html
        // head.textContent 
        
        // head.innerHTML = "<h1>hello</h1>";
        // console.log(head);

        // let a = document.querySelector("a");
        // // a.href = "https://www.youtube.com"
        // a.setAttribute("href","https://www.youtube.com")
        // a.removeAttribute("target")
        // console.log(a.getAttribute("href"));
        

//dynamic dom manupulation
   
   //     let head = document.querySelector("#h3");
   
   // let h1 = document.createElement("h1");
   // h1.innerText = "Dynamic Dom";

   // //add:-
   // h1.style.color = "red";
   // h1.style.backgroundColor = "aquamarine"
   // h1.style.fontFamily = "Arial";
   // h1.style.fontSize = "20px";
   // h1.style.display = "inline-block"

   //remove:-
    

   //toggle:-
    
   // h3.classList.toggle("head") //if h3 has already a class of name head it will remove it or if the class is empty it will add it

   // let h2 = document.createElement("h2");
   // h2.innerText = "Dynamic";
    
   // let div = document.createElement("div");
   // div.appendChild(h1);
   // div.prepend(h2);

   // document.body.append(div)
   

   //Que1:- what is the DOM? how does it represent the HTML structure?

   //Dom[documnet object model]
   // it is a programming interface (api) for web document like html and xml.

   //1. it read the html code
   //2. it convert it into a tree-like structure of object called the dom.
   //3. this structure can  then be accessed, modified and updated using the javascript

   //Que2:-what is the difference between getElementbyId anad querySelector?

   // getElementbyId can only access the id of the element

 
   //querySelector is multipurpose if cna select through id,class and tags

   //que3:- select all <li> elements and print their text using a loop.

   //     let lis = document.querySelectorAll("li");
   //     for(let i = 0; i<lis.length; i++ ){                  or         lis.forEach(function(val){
   //                                                                              console.log(val.textContent);
   //    console.log(lis[i].textContent);
   // )                                                                           }
                                                                                
   //  }
      

 //que 4:-add a highlight class to every item in a list
      // let lis = document.querySelectorAll("li:nth-child(2n)");
      // lis.forEach(function(val){
      //    val.classList.add("highlight")
      // })
   
//Event and Event Handling:-

//browser mein page par koi bhi harkat karo event raise hi jayega.
//kuch screen par ho aur aapko reaction dena ho to uss waqt aapko event handle karna aana chahiye
//event matlab koi action hua
//event listner ka matlab ha apne koi action ka reaction diya


//click

// let p = document.querySelector("p");

//     function stl(){
//         p.style.backgroundColor = "red"
//         p.style.color = "green"
//     }
    
  

//     p.addEventListener("click",stl)

//input

// let input = document.querySelector("input");

// input.addEventListener("input", function(elem){
//    console.log(elem);
   
// })

//change

// let sel = document.querySelector("select");
// let device = document.querySelector("#device")
//   sel.addEventListener("change",function(dets){
//    device.textContent = `${dets.target.value} selected`
//    console.log(dets.target.value);
// })

//keydown
 
// let h1 = document.querySelector("h1");

// window.addEventListener("keydown", function(dets){
//     if(dets.key === " "){
//       h1.textContent = "spacebar"
//     }
//     else{
//       h1.textContent = dets.key
//     }
      
// })


// let btn = document.querySelector("#btn");
// let fileinp = document.querySelector("#fileinp");
// let h1 = document.querySelector("h1");

// btn.addEventListener("click", function(){
//    fileinp.click();
// })

// fileinp.addEventListener("change", function(dets){
//    // btn.textContent = dets.target.files[0].name
//    h1.textContent = dets.target.files[0].name
//    console.log(dets);
// })

// let form  = document.querySelector("form")

// form.addEventListener("submit",function(dets){
//    dets.preventDefault();
//    console.log("form submitted");
// })

