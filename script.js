// const five = document.querySelector("#five")



// five.addEventListener("click", (events)=>{
//     console.log(events.target)
// })

// main.addEventListener("click", (e)=>{
//     console.log(e.target.innerText)
// })

// setInterval(()=>{
//     console.log("Hey...")
// }, 1000)

// setTimeout(() => {
//     console.log("I'm timeout")
// }, 10000)

/*
let random = Math.random() * 10
// let num = Math.floor(random)
let num = Math.ceil(random)

console.log(num)

*/





const main = document.querySelector("main")
// const box= document.querySelector(".box")
const btn = document.querySelector("button")
const topTxt = document.querySelector("#top")
const timer = document.querySelector("#timer")
const overlay = document.querySelector("#overlay")
const scoree = document.querySelector("#score")

const box = document.createElement("div")
box.classList.add("box")

let interval
let time = 0;
let score = 0

const randomColor = ()=>{
    let r = Math.floor(Math.random() *256)
    let g = Math.floor(Math.random() *256)
    let b = Math.floor(Math.random() *256)


    return `rgb(${r}, ${g}, ${b})`
}

const randomBox = () =>{

box.style.backgroundColor = randomColor()

    main.append(box)

    let mainH = main.clientHeight - box.offsetHeight
    let mainW = main.clientWidth - box.offsetWidth

     time += 1;
        timer.textContent = time

    const rY = Math.random() * mainH
    const rX = Math.random() * mainW
    box.style.top = `${rY}px`
    box.style.left = `${rX}px`
}




btn.addEventListener('click',() => {

    randomBox()
clearInterval(interval)


    interval = setInterval(()=>{
       randomBox()
    }, 1000)

    setTimeout(() => {
        clearInterval(interval)
        overlay.style.display = "flex"
    }, 9000);
})

box.addEventListener('click', ()=>{
    score += 1;
    scoree.textContent = score
})



// reached till 1:25:41