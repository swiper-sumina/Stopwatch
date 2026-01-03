let time = document.getElementById("time");

let hr = 0;
let min =0;
let sec = 0;

let timer = null;

document.getElementById("start").addEventListener('click',startTimer);
document.getElementById("stop").addEventListener('click',stopTimer);
document.getElementById("reset").addEventListener('click',resetTimer);

function startTimer()
{
    if(timer !== null)
    {
        return ;
    }

    timer = setInterval(function()
    {
        sec ++;

        if(sec == 60)
        {
            sec =0;
            min += 1;
        }

        if(min == 60)
        {
            min =0;
            hr +=1;
        }

        time.innerHTML=
        (hr < 10 ? "0" + hr :hr) +":" + (min < 10 ? "0" + min : min) +":"+(sec < 10 ? "0" + sec : sec) ;
    }
,1000);
}


function stopTimer()
{
    clearInterval(timer);
    timer = null;
}

function resetTimer()
{
    clearInterval(timer);
    timer = null;
    hr = 0;
    min = 0;
    sec = 0;
    time.innerHTML = "00:00:00";
}

