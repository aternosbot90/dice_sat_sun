 let h1 = document.querySelector("h1");

   window.addEventListener("keydown", function(dets){
        if(dets.key === " "){
          h1.textContent = "Spacebar";
        }
        else{
         h1.textContent = dets.key;
        }

        console.log(dets.key);
   })

   h1.addEventListener("click",function(mouse){
      h1.classList.toggle("h1");
   })
