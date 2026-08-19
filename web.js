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
var menuOpen = document.getElementById("menu-open");
var menuClose = document.getElementById("menu-close");
var skillsNav = document.querySelector('a[href="#skills"]');

function restartSkillBounce(){
    var skillItems = document.querySelectorAll(".skill-item");
    skillItems.forEach(function(skillItem){
        skillItem.style.animation = "none";
        void skillItem.offsetWidth;
        skillItem.style.animation = "";
    });
}

if(skillsNav){
    skillsNav.addEventListener("click", restartSkillBounce);
}

function openmenu(){
    if(sidemenu) sidemenu.style.right = "0";
    if(menuOpen) menuOpen.style.display = "none";
    if(menuClose) menuClose.style.display = "block";
}
function closemenu(){
    if(sidemenu) sidemenu.style.right = "-200px";
    if(menuOpen) menuOpen.style.display = "block";
    if(menuClose) menuClose.style.display = "none";
}

// Simple typewriter effect for the home title (fixed to avoid double-start/repeating characters)
document.addEventListener('DOMContentLoaded', function(){
    const texts = ["Hi, I'm Bokamoso Tau", "based in Gauteng, South Africa"];
    const typed1 = document.getElementById('typed1');
    const typed2 = document.getElementById('typed2');
    const cursor = document.getElementById('typing-cursor');
    const headerText = document.querySelector('.header-text');
    const aboutDescription = document.getElementById('about-description');
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    let formMessageTimer = null;

    function showFormMessage(message, isError){
        if(!formMessage) return;
        if(formMessageTimer) clearTimeout(formMessageTimer);
        formMessage.textContent = message;
        formMessage.classList.toggle('error', isError);
        formMessage.hidden = false;
        formMessageTimer = setTimeout(function(){
            formMessage.hidden = true;
        }, 5000);
    }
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

    if(aboutDescription){
        const originalMarkup = aboutDescription.innerHTML;
        const tokens = originalMarkup.match(/<br\s*\/?>|[^<]/gi) || [];
        let tokenIndex = 0;
        aboutDescription.innerHTML = '';

        const aboutInterval = setInterval(function(){
            if(tokenIndex >= tokens.length){
                clearInterval(aboutInterval);
                return;
            }
            aboutDescription.insertAdjacentHTML('beforeend', tokens[tokenIndex]);
            tokenIndex++;
        }, 12);
    }

    if(contactForm){
        contactForm.addEventListener('submit', async function(event){
            event.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');
            if(submitButton) submitButton.disabled = true;

            try{
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: { Accept: 'application/json' }
                });
                const result = await response.json();

                if(!response.ok || !result.success){
                    throw new Error('Unable to send the message');
                }

                contactForm.reset();
                showFormMessage('Message submitted successfully!', false);
            }catch(error){
                showFormMessage('Unable to send the message. Please try again.', true);
            }finally{
                if(submitButton) submitButton.disabled = false;
            }
        });
    }
});
