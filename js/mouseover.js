let box = document.querySelector(".box")


box.addEventListener("mouseover", function(){
    box.style.backgroundColor = "yellowgreen"
    box.textContent = "Mouse is over the box"
})

box.addEventListener("mouseout", function(){
    box.style.backgroundColor = "red"
    box.textContent = "Mouse is out of the box"
})   


window.addEventListener("mousemove", function(dets){
    
     box.style.top = dets.clientY + "px"
     box.style.left = dets.clientX + "px"
    // console.log("x-axis",dets.clientX);
    // console.log("y-axis",dets.clientY);
})