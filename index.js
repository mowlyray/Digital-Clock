let day = document.getElementById('day');
let date = document.getElementById('date');
let month = document.getElementById('month');
let year = document.getElementById('year');

let hours = document.getElementById('hour');
let minutes = document.getElementById('minute');
let seconds = document.getElementById('second');
let periods = document.getElementById('period');


var dow = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
var monthName=["January","February","March","April","May","June","July","August","September","October","November","December"];

function clock() {

    let currentTime= new Date();
    let ampm;
    
    let da=dow[currentTime.getDay()];
    let d = currentTime.getDate();
    let mo =  monthName[currentTime.getMonth()];
    let y = currentTime.getFullYear();

    let h = currentTime.getHours() ;
    let min = currentTime.getMinutes();
    let sec = currentTime.getSeconds();

    if(h = h % 12 || 12){
        ampm="PM";
    }
    else{
        ampm="AM";
    }

    h = (h<10) ? "0" + h : h;
    min = (min<10) ? "0" + min : min;
    sec = (sec<10) ? "0" + sec : sec;


    day.innerHTML = da;
    date.innerHTML = d;
    month.innerHTML = mo;
    year.innerHTML = y;
    hours.innerHTML = h;
    minutes.innerHTML = min;
    seconds.innerHTML = sec;
    periods.innerHTML = ampm;

   
};
setInterval(clock,1000);
