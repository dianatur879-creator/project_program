// email
const emailInput = document.querySelector('#email_input');
const emailButton = document.querySelector('#email_button');
const emailSpan = document.querySelector('#email_result');

// проверка 
const emailRegExp = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;

emailButton.addEventListener('click', () => {
    if (emailRegExp.test(emailInput.value)) {
        emailSpan.innerHTML = "Email введён корректно";
        emailSpan.style.color = "green";
    } else {
        emailSpan.innerHTML = "Некорректный email";
        emailSpan.style.color = "red";
    }
});
// красный квадрат
const parent = document.querySelector('.parent_block');
const child = document.querySelector('.child_block');

if (parent && child) {
    const w = parent.clientWidth - child.offsetWidth; 
    const h = parent.clientHeight - child.offsetHeight; 

    let speed = 2; 
    let distance = 0; 

    const perimeter = 2 * (w + h); 

   
    const posAt = (d) => {
        d = d % perimeter; 
        if (d < w) {
            return { x: d, y: 0 }; 
        } else if (d < w + h) {
            return { x: w, y: d - w }; 
        } else if (d < 2 * w + h) {
            return { x: w - (d - (w + h)), y: h }; 
        } else {
            return { x: 0, y: h - (d - (2 * w + h)) }; 
        }
    };

    function moveAlongSquare() {
        const pos = posAt(distance);
        child.style.left = pos.x + 'px';
        child.style.top = pos.y + 'px';

        distance += speed;
        requestAnimationFrame(moveAlongSquare);
    }


    const startPos = posAt(0);
    child.style.left = startPos.x + 'px';
    child.style.top = startPos.y + 'px';


    requestAnimationFrame(moveAlongSquare);
}




// STOPWATCH
let minutes = 0, seconds = 0, mlSeconds = 0;
let interval;

const minutesEl = document.getElementById('minutesS');
const secondsEl = document.getElementById('secondsS');
const mlSecondsEl = document.getElementById('ml-secondsS');

document.getElementById('start').addEventListener('click', () => {
    clearInterval(interval);
    interval = setInterval(() => {
        mlSeconds += 10;
        if (mlSeconds >= 1000) {
            mlSeconds = 0;
            seconds++;
        }
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }

        minutesEl.textContent = minutes.toString().padStart(2,'0');
        secondsEl.textContent = seconds.toString().padStart(2,'0');
        mlSecondsEl.textContent = Math.floor(mlSeconds/10).toString().padStart(2,'0');
    }, 10);
});

document.getElementById('stop').addEventListener('click', () => {
    clearInterval(interval);
});

document.getElementById('reset').addEventListener('click', () => {
    clearInterval(interval);
    minutes = 0; seconds = 0; mlSeconds = 0;
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    mlSecondsEl.textContent = '00';
});
