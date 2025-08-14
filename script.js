let box=document.querySelector("#box");
let boxes=box.children;
let comp=[];
let user=[];
let level=0;
let started=false;
let h2=document.querySelector("h2");
document.addEventListener("keypress",()=>{
    if(started==false){
        console.log("Game Started");
        started=true;
        comp=[];
        level=0;
        levelup();
    }
})
function levelup(){
    user=[];
    level++;
    if(level==11){
        h2.innerHTML=`Wohoo! You won the match. Your Score is ${level-1} <br> Press any key to play Again`;
        started=false;
    }
    
    h2.innerText=`Level ${level}`;
    let rand=Math.floor(Math.random()*4);
    comp.push(rand);
    console.log(comp);
    flash(rand);
}

function flash(rand_idx){
    boxes[rand_idx].className="flash_div";
    setTimeout(()=>{
        boxes[rand_idx].classList.remove("flash_div");
    },200);
}

for(let i=0;i<boxes.length;i++){
    boxes[i].addEventListener("click",()=>{
        flash(i);
        user.push(i);
        console.log(user);
        checkseq(user.indexOf(i));
    });
    
}

function checkseq(idx){
    if(user[idx]===comp[idx]){
        if(user.length===comp.length)
        setTimeout(levelup,1000);
    }
    else{
        h2.innerText=`Game Over !! Your Score is ${level-1}. Press any key to Restart`;
        started=false;
    }
}