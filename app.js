let name = 'LITECH IT ACADEMY'
let logo = document.querySelector('#logo')

logo.innerHTML = name;

let num = 0

const count = document.querySelector('#count')
const plusBtn = document.querySelector('#plus-btn')

plusBtn.addEventListener('click', ()=>{
    num += 2
    count.textContent = `COUNT: ${num}`
})