const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});



const links = document.querySelectorAll("#menu a");

links.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});



const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});


const form = document.getElementById("contactForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nom = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(nom === "" || email === "" || message === ""){

        result.style.color = "red";
        result.textContent = "Veuillez remplir tous les champs.";

        return;
    }

    result.style.color = "green";
    result.textContent = "Votre message a été envoyé avec succès !";

    form.reset();

});



const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{

    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "1s";

    observer.observe(section);

});



const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});


const darkBtn = document.createElement("button");

darkBtn.innerHTML = "🌙";

darkBtn.style.position = "fixed";
darkBtn.style.bottom = "90px";
darkBtn.style.right = "25px";
darkBtn.style.width = "55px";
darkBtn.style.height = "55px";
darkBtn.style.border = "none";
darkBtn.style.borderRadius = "50%";
darkBtn.style.background = "#222";
darkBtn.style.color = "#fff";
darkBtn.style.fontSize = "22px";
darkBtn.style.cursor = "pointer";
darkBtn.style.zIndex = "1000";

document.body.appendChild(darkBtn);

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

darkBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }

});
