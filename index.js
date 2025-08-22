var isStop=true;
var s=0;
var min=0;
var h=0;
function Start(){
    console.log("starting");
    if(isStop==true){
        isStop=false;
        timer();
    }
}
function timer(){
    if(isStop == false){
        s=parseInt(s);
        h=parseInt(h);
        min=parseInt(min);
        s++;
        if(s >60){
            s=0;
            min++;
        }
        if(min >60){
            min=0;
            h++;
        }
        if(s<10){
            s="0"+s
        }
        if(min<10){
            min="0"+min
        }
        if(h<10){
            h="0"+h;
        }
        stopWatch.innerHTML= h +':' + min+ ':' +s;
        setTimeout("timer()", 1000);
    }
}
function  Stop(){
    isStop=true;
}
function reset(){
    isStop=true;
    s=0;
    min=0;
    h=0;
    stopWatch.innerHTML= "00:00:00"

}

