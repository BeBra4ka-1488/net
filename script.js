let cart = 0
let book1 = 0
let book2 = 0
let book3 = 0
let book4 = 0
let book5 = 0
let book6 = 0
let click_counter = 0

function fun1(){
    cart++
    book1++
    nav_cart.innerText=cart
    main_cart1.innerText="Add To Card ("+book1+")"
    item1.classList.add("active")
    setTimeout(()=>{
        item1.classList.remove("active")
    },1000)
let audio = new Audio("/pib.mp3")
audio.play()
}
function fun2(){
    cart++
    book2++
    nav_cart.innerText=cart
    main_cart2.innerText="Add To Card ("+book2+")"
    item2.classList.add("active")
    setTimeout(()=>{
        item1.classList.remove("active")
    },1000)
}
function fun3(){
    cart++
    book3++
    nav_cart.innerText=cart
    main_cart3.innerText="Add To Card ("+book3+")"
    item3.classList.add("active")
    setTimeout(()=>{
        item3.classList.remove("active")
    },1000)
}
function fun4(){
    cart++
    book4++
    nav_cart.innerText=cart
    main_cart4.innerText="Add To Card ("+book4+")"
    item4.classList.add("active")
    setTimeout(()=>{
        item4.classList.remove("active")
    },1000)
}
function fun5(){
    cart++
    book5++
    nav_cart.innerText=cart
    main_cart5.innerText="Add To Card ("+book5+")"
    item5.classList.add("active")
    setTimeout(()=>{
        item5.classList.remove("active")
    },1000)
}
function fun6(){
    cart++
    book6++
    nav_cart.innerText=cart

    main_cart6.innerText="Add To Card ("+book6+")"
    item6.classList.add("active")
    setTimeout(()=>{
        item6.classList.remove("active")
    },1000)
}   
function tema(){
    
    if(click_counter==0){
         tema1.style.background = "url(https://foni.papik.pro/uploads/posts/2024-09/foni-papik-pro-kek8-p-kartinki-planeta-solntse-na-prozrachnom-fo-3.png)"
        tema1.style.backgroundSize = "100% 100%"
            main.style.background = "#1B3764"
    item1.style.background = "#3062B3"
    item2.style.background = "#3062B3"
    item3.style.background = "#3062B3"
    item4.style.background = "#3062B3"
    item5.style.background = "#3062B3"
    item6.style.background = "#3062B3"
    item1.style.color = "white"
     item2.style.color = "white"
      item3.style.color = "white"
       item4.style.color = "white"
        item5.style.color = "white"
         item6.style.color = "white"
    main_p1.style.color = "white"
    main_p2.style.color = "white"
    main_p3.style.color = "white"
    main_p4.style.color = "white"
    main_p5.style.color = "white"
    main_p6.style.color = "white"
    section.style.background = "#3062B3"
     click_counter = 1
    }
    else{
        
        tema1.style.background = "url(https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/330px-FullMoon2010.jpg)"
        tema1.style.backgroundSize = "100% 100%"
        main.style.background = ""
        item1.style.background = ""
        item2.style.background = ""
        item3.style.background = ""
        item4.style.background = ""
        item5.style.background = ""
        item6.style.background = ""
        item1.style.color = ""
         item2.style.color = ""
          item3.style.color = ""
           item4.style.color = ""
            item5.style.color = ""
             item6.style.color = ""
        main_p1.style.color = ""
        main_p2.style.color = ""
        main_p3.style.color = ""
        main_p4.style.color = ""
        main_p5.style.color = ""
        main_p6.style.color = ""
        section.style.background = ""
        click_counter = 0
    }

}
