const SALUD = document.getElementById("salud");
const FELICIDAD = document.getElementById("felicidad");
const LIMPIEZA = document.getElementById("limpieza");
const ENERGIA = document.getElementById("energia");

const BTN_SHOWER = document.getElementById("btn-shower");
const BTN_FOOD = document.getElementById("btn-food");
const BTN_PLAY = document.getElementById("btn-play");
const BTN_SLEEP = document.getElementById("btn-sleep");
const BTN_REPRIMAND = document.getElementById("btn-reprimand");
const BTN_STROKE = document.getElementById("btn-stroke");



const actualizarStats = () => {
    SALUD.innerText = "☀️".repeat(tamagotchi.salud);
    FELICIDAD.innerText = "☀️".repeat(tamagotchi.felicidad);
    LIMPIEZA.innerText = "☀️".repeat(tamagotchi.limpieza);
    ENERGIA.innerText = "☀️".repeat(tamagotchi.energia);
};



const cambiarEstado = (estado, cantidad) => {
    tamagotchi[estado] += cantidad;

    tamagotchi[estado] = Math.max(0, Math.min(10, tamagotchi[estado]));
};



const comprobarEstado = () => {
    if (
        tamagotchi.salud === 0 ||
        tamagotchi.felicidad === 0 ||
        tamagotchi.limpieza === 0 ||
        tamagotchi.energia === 0
    ) {
        BTN_SHOWER.removeEventListener("click", duchar);
        BTN_FOOD.removeEventListener("click", alimentar);
        BTN_PLAY.removeEventListener("click", jugar);
        BTN_SLEEP.removeEventListener("click", dormir);
        BTN_REPRIMAND.removeEventListener("click", reprender);
        BTN_STROKE.removeEventListener("click", acariciar);

        clearInterval(vidaInterval);

        alert("💀 Tu Tamagotchi ha muerto");
    }
};



const duchar = () => {
    tamagotchi.limpieza = 10;
    cambiarEstado("salud", 3);

    actualizarStats();
    comprobarEstado();
};

const alimentar = () => {
    cambiarEstado("energia", 3);
    cambiarEstado("felicidad", 2);
    cambiarEstado("limpieza", -1);

    actualizarStats();
    comprobarEstado();
};

const jugar = () => {
    cambiarEstado("felicidad", 2);
    cambiarEstado("energia", -2);
    cambiarEstado("limpieza", -2);

    actualizarStats();
    comprobarEstado();
};

const dormir = () => {
    cambiarEstado("energia", 5);
    cambiarEstado("salud", 2);

    actualizarStats();
    comprobarEstado();
};

const reprender = () => {
    cambiarEstado("felicidad", -3);

    actualizarStats();
    comprobarEstado();
};

const acariciar = () => {
    cambiarEstado("felicidad", 4);

    actualizarStats();
    comprobarEstado();
};



BTN_SHOWER.addEventListener("click", duchar);
BTN_FOOD.addEventListener("click", alimentar);
BTN_PLAY.addEventListener("click", jugar);
BTN_SLEEP.addEventListener("click", dormir);
BTN_REPRIMAND.addEventListener("click", reprender);
BTN_STROKE.addEventListener("click", acariciar);



const vidaInterval = setInterval(() => {

    cambiarEstado("salud", -1);
    cambiarEstado("felicidad", -1);
    cambiarEstado("limpieza", -1);
    cambiarEstado("energia", -1);

    actualizarStats();
    comprobarEstado();

}, 5000);



actualizarStats();