let guestScore = 0
let homeScore = 0

document.getElementById("home-score").textContent = homeScore
document.getElementById("guest-score").textContent = guestScore

function newGame() {
    let newGme = guestScore = homeScore = 0
    document.getElementById("guest-score").textContent = guestScore
    document.getElementById("home-score").textContent = homeScore
    console.log(newGme)
}

function guest1() {
    let newScore = guestScore += 1
    document.getElementById("guest-score").textContent = guestScore
    console.log(newScore)
}

function guest2() {
    let newScore = guestScore += 2
    document.getElementById("guest-score").textContent = guestScore
    console.log(newScore)
}

function guest3() {
    let newScore = guestScore += 3
    document.getElementById("guest-score").textContent = guestScore
    console.log(newScore)
}

function home1() {
    let newScore = homeScore += 1
    document.getElementById("home-score").textContent = homeScore
    console.log(newScore)
}

function home2() {
    let newScore = homeScore += 2
    document.getElementById("home-score").textContent = homeScore
    console.log(newScore)
}

function home3() {
    let newScore = homeScore += 3
    document.getElementById("home-score").textContent = homeScore
    console.log(newScore)
}

