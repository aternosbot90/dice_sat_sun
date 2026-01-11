const profilecard = document.querySelector('.profile-card')
const cardheader = document.createElement('div')
   cardheader.classList.add('card-header')
const profileimg = document.createElement('div')
    profileimg.classList.add('profile-img')
const img = document.createElement('img')
img.src = "https://plus.unsplash.com/premium_photo-1764546983132-39153e2e2b9e?q=80&w=795&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
img.alt = "";

  profileimg.appendChild(img)

  const cardbody = document.createElement('div')
     cardbody.classList.add('card-body')

     const h3 = document.createElement('h3')
     h3.textContent = "Frontend-developer"
     const p = document.createElement('p')
     p.textContent = "Tech Job-Seeker"
    
   const socialicons = document.createElement('div')
    socialicons.classList.add('social-icons')
     
    const a1 = document.createElement('a')
    a1.href = "#"
    let i1 = document.createElement("i")
    i1.classList.add("fab")
    i1.classList.add("fa-linkedin-in")
    a1.appendChild(i1)

    const a2 = document.createElement('a')
    a2.href = "#"
    let i2 = document.createElement("i")
    i2.classList.add("fab")
    i2.classList.add("fa-github")
    a2.appendChild(i2)

    const a3 = document.createElement('a')
    a3.href = "#"
    let i3 = document.createElement("i")
    i3.classList.add("fas")
    i3.classList.add("fa-envelope")
    a3.appendChild(i3)

    const btn = document.createElement('button')
    btn.classList.add('btn')
    btn.textContent = "Message"

    socialicons.appendChild(a1)
    socialicons.appendChild(a2)
    socialicons.appendChild(a3)

    cardbody.appendChild(h3)
    cardbody.appendChild(p)
    cardbody.appendChild(socialicons)
    cardbody.appendChild(btn)
  
    profilecard.appendChild(cardheader)
    profilecard.appendChild(profileimg)
    profilecard.appendChild(cardbody)

