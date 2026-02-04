const time = document.querySelector('.time');
const notificationLessHalf = document.querySelector('.notificationLessHalf');

let i = 60;
const idInterval1 = setInterval(() => {
    if (i === 30) {
        notificationLessHalf.textContent = `more than half over`;
    } else if (i === 1) {
        clearInterval(idInterval1);
    }
    i--;
    time.textContent = i > 10 ? `0:${i}` : `0:0${i}`;
}, 1000);

const time2 = document.querySelector('.time2');
const square = document.querySelector('.square');
const toAppendbtn = document.querySelector('.toAppendbtn');


const thirtySec = () => {
    square.style.animationName = '';
    let secconds = 30;
    const idInterval2 = setInterval(() => {
        secconds--;
        time2.textContent = secconds > 10 ? `0:${secconds}` : `0:0${secconds}`;
        if (secconds === 10) {
            square.style.animationName = 'rotateSquare';
        } else if (secconds === 0) {
            toAppendbtn.innerHTML = `<button id="repeat" type="button">repeat?</button>`;
            clearInterval(idInterval2);
        }
    }, 1000);
};

thirtySec();


toAppendbtn.addEventListener('click', event => {
    if (event.target.id === "repeat") {
        // secconds = 30;
        thirtySec()
    }
})