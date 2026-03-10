const timer = document.getElementById('timer');
const start = document.getElementById('start');
const stop = document.getElementById('stop');
const reset = document.getElementById('reset');

let time = undefined;

let minutes = 30;
let seconds = 60;
let tr = '';

function counter() {

    tr = ` ${minutes-1}:${seconds-1}`;
    timer.textContent = tr;

    seconds -= 1;

    if (seconds == -1) {
        minutes -= 1;
        seconds = 60;
    }

    if (minutes == 0 && seconds == 0) {
        timer.textContent = '30:00'
        clearInterval(time)
    }
}

start.addEventListener('click', () => {
    time = setInterval(counter, 1000);
});

stop.addEventListener('click', () => {
    clearInterval(time)
});

reset.addEventListener('click', () => {
    clearInterval(time)
    minutes = 30;
    seconds = 60;
    timer.textContent = '30:00'
});