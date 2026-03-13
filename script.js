// TIMER
let seconds=0;
setInterval(()=>{
  seconds++;
  let mins=Math.floor(seconds/60);
  let secs=seconds%60;
  let time=String(mins).padStart(2,"0")+":"+String(secs).padStart(2,"0");
  document.getElementById("timer").innerText=time;
  document.getElementById("timer2").innerText=time;
},1000);

// SPARKLES
let sparkleCount = window.innerWidth < 768 ? 30 : 70;
for(let i=0;i<sparkleCount;i++){
  let s=document.createElement("span");
  s.style.left=Math.random()*100+"%";
  s.style.top=Math.random()*100+"%";
  s.style.animationDelay=Math.random()*5+"s";
  document.querySelectorAll(".sparkles").forEach(sp=>{
    sp.appendChild(s.cloneNode());
  });
}

// SHUTTER / FLASH
function takePhoto(){
  const frame=document.querySelector(".frame");
  const shutterUI=document.getElementById("lensShutter");
  const flash=document.getElementById("flash");

  frame.style.filter=window.innerWidth<768?"blur(3px)":"blur(6px)";
  frame.classList.add("shake");

  shutterUI.classList.add("shutterClose");
  flash.classList.add("flashActive");

  setTimeout(()=>{
    flash.classList.remove("flashActive");
    shutterUI.classList.remove("shutterClose");
    document.getElementById("page1").style.display="none";
    document.getElementById("page2").style.display="flex";
    setTimeout(()=>{
      let invite=document.querySelector(".invite");
      invite.style.opacity="1";
      invite.style.filter="blur(0)";
      invite.style.transform="translateY(0) scale(1)";
    },300);
  },600);
}