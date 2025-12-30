let starti = document.getElementById('plusSeconde');
let reset = document.getElementById('reset');
let countdownElement = document.getElementById('countdown');
let countdown = 0;
function start(){
    setInterval(()=>{
 countdown++ 
countdownElement.innerHTML = countdown
    },1000)
    
    
}
start()
function plus(){
    countdown = countdown + 20
}

starti.addEventListener("click",plus)
reset.addEventListener("click",()=>{
    countdown = 0
}   )
