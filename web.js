// Tabs: switch content sections
var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname){
    for(var i=0;i<tablinks.length;i++){
        tablinks[i].classList.remove("active-link");
    }
    for(var j=0;j<tabcontents.length;j++){
        tabcontents[j].classList.remove("active-tab");
    }
    // Use event.currentTarget if available, otherwise attempt to find the clicked element
    if(typeof event !== 'undefined' && event.currentTarget){
        event.currentTarget.classList.add("active-link");
    }
    var el = document.getElementById(tabname);
    if(el) el.classList.add("active-tab");
}

// Mobile side menu open/close
var sidemenu = document.getElementById("sidemenu");

function openmenu(){
    if(sidemenu) sidemenu.style.right = "0";
}
function closemenu(){
    if(sidemenu) sidemenu.style.right = "-200px";
}

// Simple typewriter effect for the home title (fixed to avoid double-start/repeating characters)
document.addEventListener('DOMContentLoaded', function(){
    const texts = ["Hi, I'm Bokamoso Tau", "based in Gauteng, South Africa"];
    const typed1 = document.getElementById('typed1');
    const typed2 = document.getElementById('typed2');
    const cursor = document.getElementById('typing-cursor');
    const headerText = document.querySelector('.header-text');
    const typingDelay = 60; // ms per character
    const betweenDelay = 700; // pause between lines
    const fallbackDelay = 900; // fallback if animationend doesn't fire
    let started = false;
    let fallbackTimer = null;

    function typeText(element, text, cb){
        let i = 0;
        element.textContent = '';
        const interval = setInterval(()=>{
            // guard to avoid reading out-of-bounds
            if(i >= text.length){
                clearInterval(interval);
                setTimeout(cb, betweenDelay);
                return;
            }
            element.textContent += text.charAt(i);
            i++;
        }, typingDelay);
    }

    function startTyping(){
        if(started) return;
        started = true;
        if(!typed1 || !typed2){
            // nothing to type to
            if(cursor) cursor.style.display = 'none';
            return;
        }
        typeText(typed1, texts[0], function(){
            typeText(typed2, texts[1], function(){
                // finished typing; hide cursor after a short pause
                setTimeout(()=>{ if(cursor) cursor.style.display = 'none'; }, 800);
            });
        });
    }

    if(headerText){
        // Start typing after the pop-up animation finishes so the motion feels sequential
        const onAnimEnd = function(){
            headerText.removeEventListener('animationend', onAnimEnd);
            if(fallbackTimer) clearTimeout(fallbackTimer);
            startTyping();
        };
        headerText.addEventListener('animationend', onAnimEnd);
        // fallback in case animationend doesn't fire (older browsers)
        fallbackTimer = setTimeout(function(){ if(!started) startTyping(); }, fallbackDelay + 50);
    } else {
        startTyping();
    }
});
