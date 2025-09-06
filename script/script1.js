
let leftarrow=document.getElementById("left-arrow")

let rightarrow=document.getElementById("right-arrow")

let popularcontainer=document.querySelector(".popular-container")
// let mostpopularmovie=document.querySelector(".most-popular-movie")


const scrollamount=350

rightarrow.addEventListener("click",()=>{
    // rightarrow.style.background="red"
    popularcontainer.scrollBy({left:scrollamount,behavior:"smooth"})

})

leftarrow.addEventListener("click",()=>{
    // leftarrow.style.background="red"
    popularcontainer.scrollBy({left:-scrollamount,behavior:"smooth"})

})

let  upcomingleftarrow=document.getElementById("upcoming-left-arrow")
let upcomingrightarrow=document.getElementById("upcoming-right-arrow")
let upcomingcontainer=document.querySelector(".upcoming-container")

const scrollamount1=350

upcomingrightarrow.addEventListener("click",()=>{
    // rightarrow.style.background="red"
    upcomingcontainer.scrollBy({left:scrollamount1,behavior:"smooth"})

})

upcomingleftarrow.addEventListener("click",()=>{
    // leftarrow.style.background="red"
    upcomingcontainer.scrollBy({left:-scrollamount1,behavior:"smooth"})

})
