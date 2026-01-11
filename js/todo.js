let input = document.querySelector("#todo-input")
let btn = document.querySelector("#add-btn")
let ol = document.querySelector("#todo-Items-container")

btn.addEventListener("click",function(){
    
      let li = document.createElement("li")
      let deletebtn = document.createElement('button')
      deletebtn.textContent = "X"
      deletebtn.addEventListener("click", function(){
        li.remove();
      })

      li.textContent = input.value
      li.appendChild(deletebtn)

      ol.appendChild(li)
      input.value = ""
})