// selecting
let input=document.querySelector("input")

//adding value
function adding(a){
    input.value += a
}

// clear function

function clr(){
    input.value=""
}

function del(){
    input.value = input.value.slice(0,input.value.length-1)
}

// Final fun

function final(){
    input.value = eval(input.value)
}