const container=document.getElementById("container");

const message="I LOVE YOU SO MUCH DEEPIKA ❤️";

for(let i=0;i<220;i++){

    let text=document.createElement("div");

    text.className="text";

    text.innerHTML=message;

    text.style.left=Math.random()*100+"vw";

    text.style.top=Math.random()*100+"vh";

    text.style.fontSize=(14+Math.random()*34)+"px";

    text.style.transform="rotate("+(Math.random()*360)+"deg)";

    let duration=8+Math.random()*10;

    text.style.animationDuration=duration+"s";

    text.style.animationDelay=(-Math.random()*duration)+"s";

    container.appendChild(text);

}

for(let i=0;i<70;i++){

    let heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top=Math.random()*100+"vh";

    heart.style.fontSize=(18+Math.random()*30)+"px";

    let duration=6+Math.random()*8;

    heart.style.animationDuration=duration+"s";

    heart.style.animationDelay=(-Math.random()*duration)+"s";

    container.appendChild(heart);

}

for(let i=0;i<250;i++){

    let star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*2+"s";

    container.appendChild(star);

}