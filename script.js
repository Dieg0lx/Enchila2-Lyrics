const playButton = document.getElementById("playButton");
const lyrics = document.getElementById("lyrics");
const song = document.getElementById("song");
const Title = document.getElementById("Title");
const background = document.getElementById("background");
const overlay = document.getElementById("pulse-overlay");

const strobeEffect = document.getElementById("strobe-effect");


//Analizador de audio
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const source = audioCtx.createMediaElementSource(song);
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 256;

source.connect(analyser);
analyser.connect(audioCtx.destination);

const dataArray = new Uint8Array(analyser.frequencyBinCount);

const originalTitle = Title.textContent;
Title.innerHTML = "";

for(let char of originalTitle) {

    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    span.classList.add("led-letter");
    Title.appendChild(span);
}


const LyricsData = [
    //coro 1
    {time: 0.50, line: "Estos raperos en español no saben nada nada", style: 'resaltado'},
    {time: 3.25, line: "(nada)", style: 'resaltado'},
    {time: 3.60, line: "Me los como en enchiladas", style: 'resaltado'},
    {time: 5, line: "ñam ñam", style: 'resaltado'},
    {time: 5.75, line: "Cambio tu vida y tu flow de una patada", style: 'resaltado'},
    {time: 7.75, line: "(pugh)", style: 'resaltado'},
    {time: 8.25, line: "Oops, me pasé, necesitará una enterrada", style: 'resaltado'},
    //verso 1
    {time: 10.75, line: "Llego al rave con mis VIP", style: 'resaltado2'},
    {time: 12.40, line: "Fuck tu ganga Lui Vi", style: 'resaltado2'},
    {time: 14, line: "TwentyTwenty traigo el fit", style: 'resaltado2'},
    {time: 15.30, line: "Molly, tussi en la baggy", style: 'resaltado2'},
    {time: 16.60, line: "Uh soy del sur prende el kush", style: 'resaltado2'},
    {time: 18.75, line: "La vi tomando azul", style: 'resaltado2'},
    {time: 19.75, line: "Bailando le brilla el blush", style: 'resaltado2'},
    {time: 21.35, line: "¿Cómo estas? Me dijo bien", style: 'resaltado2'},
    {time: 23, line: "Me dijo saca plan", style: 'resaltado2'},
    {time: 24, line: "Y me la lleve de tour", style: 'resaltado2'},
    {time: 25.50, line: "Prendí un bate y a volar", style: 'resaltado2'},
    {time: 27, line: "De Tabasco hasta Can", style: 'resaltado2'},
    {time: 28, line: "cun, cu, cu, cun", style: 'resaltado'},
    {time: 29.75, line: "De Tabasco hasta Can", style: 'resaltado2'},
    {time: 30.90, line: "cu, cu, cu, cu", style: 'resaltado'},
    {time: 33, line: "La ventana siempre abajo", style: 'resaltado2'},
    {time: 34.50, line: " mucho moncho y en la radio sueno", style: 'resaltado2'},
    {time: 36.50, line: "Yo", style: 'resaltado'},
    {time: 37, line: "A doscientos el motor", style: 'resaltado2'},
    {time: 38.25, line: "no paramos ni pal' baño", style: 'resaltado2'},
    {time: 39.70, line: "celulares modo avión", style: 'resaltado2'},
    {time: 41, line: "Ella se broncea en el Sol", style: 'resaltado2'},
    {time: 42.40, line: "yo fumándome otro blunt", style: 'resaltado2'},
    //interludio
    {time: 44, line: "...............", style: 'resaltado'},
    //verso 2
    {time: 50.70, line: "Ella mide uno siete", style: 'resaltado2'},
    {time: 51.80, line: "Yo con mis diecisiete", style: 'resaltado2'},
    {time: 53.60, line: "Nos perdimos en Yucatan", style: 'resaltado2'},
    {time: 54.80, line: "y no hay quien nos encuentre", style: 'resaltado2'},
    {time: 56.20, line: "Manglares", style: 'resaltado2'},
    {time: 56.90, line: "lagunas", style: 'resaltado2'},
    {time: 57.80, line: "Lunares", style: 'resaltado2'},
    {time: 58.50, line: "espuma", style: 'resaltado2'},
    {time: 59, line: "El Mar", style: 'resaltado2'},
    {time: 60, line: "la Luna", style: 'resaltado2'},
    {time: 60.70, line: "La Mari", style: 'resaltado2'},
    {time: 61.50, line: "fuma", style: 'resaltado2'},
    {time: 62.40, line: "fuma...", style: 'resaltado'},
    {time: 65, line: "La Mari", style: 'resaltado2'},
    {time: 65.80, line: "fuma...", style: 'resaltado'},
    {time: 67.60, line: "Me pierdo entre tu piel", style: 'resaltado2'},
    {time: 69.10, line: "Brillo bajo la luna", style: 'resaltado2'},
    {time: 70.50, line: "Nos perdemos en la marea", style: 'resaltado2'},
    {time: 72, line: "hasta que el sol nos una", style: 'resaltado2'},
    //coro 2
    {time: 74.05, line: "Estos raperos en español no saben nada nada", style: 'resaltado'},
    {time: 76.60, line: "(nada)", style: 'resaltado'},
    {time: 77.15, line: "Me los como en enchiladas", style: 'resaltado'},
    {time: 78.50, line: "ñam ñam", style: 'resaltado'},
    {time: 79.30, line: "Cambio tu vida y tu flow de una patada", style: 'resaltado'},
    {time: 81.50, line: "(pugh)", style: 'resaltado'},
    {time: 82, line: "Oops, me pasé, necesitará una enterrada", style: 'resaltado'},
    {time: 84, line: ".........", style: 'resaltado'},
    {time: 88, line: "(Ya me canse)", style: 'resaltado'},
    {time: 88, line: "..........", style: 'resaltado'},


]

let currentLine = -1;

let strobeActive = false;

let strobeInterval;

function TypeWriterEffect(line, style) {

    lyrics.textContent = ""; 
    lyrics.className = "";

    if(style){
        lyrics.classList.add(style);
    }
    let i = 0;

    function typeNextLetter() {
    if(i < line.length) {
        lyrics.textContent += line.charAt(i);
        i++;
        setTimeout(typeNextLetter, 10);
    }
}
    typeNextLetter();

}

function animateLEDTitle() {

 const spans = Title.querySelectorAll('.led-letter');
 const count = Math.floor(Math.random() * 4) + 2;
 const indices = [];

 while(indices.length < count) {
    const idx = Math.floor(Math.random() * spans.length);
    if(!indices.includes(idx) && spans[idx].textContent.trim() !== "") {
        indices.push(idx);
    }
}

    indices.forEach(idx => spans[idx].classList.add('led-off'));
    
    setTimeout(() => {
        indices.forEach(idx => spans[idx].classList.remove('led-off'));
    }, 300 + Math.random() * 300);

}

setInterval(animateLEDTitle, 1000);

function showStrobeEffect(){
  strobeEffect.innerHTML = "";
  strobeEffect.style.display = "block";

  strobeInterval = setInterval(() => {
    strobeEffect.innerHTML = "";
    const words = ["cu", "cun", "cu", "cun", "cun", "cu", "cun"];
    const total = 30;

    for(let i = 0; i < total; i++){
    const span = document.createElement("span");

    span.textContent = words[Math.floor(Math.random() * words.length)];
    span.className = "strobe-word";

    span.style.position = "absolute";
    span.style.left = Math.random() * 90 + "%";
    span.style.top = Math.random() * 80 + "%";
    strobeEffect.appendChild(span);

  }
  
  }, 250);

}

function hideStrobeEffect() {
    strobeEffect.style.display = "none";
    strobeEffect.innerHTML = "";
}

function animatePulse(){

    requestAnimationFrame(animatePulse);
    analyser.getByteFrequencyData(dataArray);

    let bass = 0;
    const bassBins = 10;
    for(let i = 0; i < bassBins; i++) {
        bass += dataArray[i];
    }
    bass = bass / bassBins;

    const intensity = bass / 100;

    overlay.style.opacity = 0.6 + intensity * 0.5;
    overlay.style.filter = `blur(${30 + intensity * 50}px)`;
}

    animatePulse();

playButton.addEventListener("click", () => {

    audioCtx.resume().then(() => {
        song.play();
        playButton.style.display = "none";
        Title.style.display = "none";
    });
  

});

song.addEventListener("timeupdate", () => {

    let newLine = -1;
    for(let i = 0; i < LyricsData.length; i++) {
        if(song.currentTime >= LyricsData[i].time) {
                newLine = i;
        }
    }

    if(newLine !== -1 && LyricsData[newLine].line === "cu, cu, cu, cu") {
        if(!strobeActive){
            strobeActive = true;
            lyrics.style.visibility = "hidden";
            showStrobeEffect();
        }
    }else{
        if(strobeActive){
            strobeActive = false;
            hideStrobeEffect();
            lyrics.style.visibility = "visible";
    }

        if(newLine !== -1 && currentLine !== newLine){
            currentLine = newLine;
            TypeWriterEffect(LyricsData[newLine].line, LyricsData[newLine].style);
    }
}

});
