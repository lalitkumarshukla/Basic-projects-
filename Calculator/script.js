const display = document.getElementById("display")
const buttons = document.querySelectorAll('.btn')

let firstNum = ''
let operator = ''
let secontNum = ''
let resultShow = ''

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        const val = buttons[i].innerText

        if (val === 'C') {
            firstNum = ''
            secontNum = ''
            operator = ''
            display.innerText = 0

            return
        }

        else if (val === 'X') {
            alert("we will wwork on this later")
        }

        //if operator are pressed
        else if (val === '+' || val === '-' || val === '*' || val === '/') {
            if (firstNum == '') return
            operator = val
            display.innerText = firstNum + operator
            return
        }

        else if (val === '=') {
            let result = ''
            if (operator === '+') {
                result = Number(firstNum) + Number(secontNum);
            }
            if (operator === '-') {
                result = Number(firstNum) - Number(secontNum);
            }
            if (operator === '*') {
                result = Number(firstNum) * Number(secontNum);
            }
            if (operator === '/') {
                result = Number(firstNum) / Number(secontNum);
                if (result == Infinity) {
                    result = 'Undefined'
                    alert('You cannont Divide any no by Zero.')
                }
            }

            display.innerText = result

            secontNum = ''
            operator = ''
            firstNum = result
            resultShow = true

            return

        }
        //if no is presed
        if (operator === '') {
            if (resultShow) {
                firstNum = ''
                resultShow = false
            }
            firstNum += val;
            display.innerText = firstNum
        } else {
            secontNum += val
            display.innerText = firstNum + operator + secontNum
        }

    })
}


