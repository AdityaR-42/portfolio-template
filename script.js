const container = document.querySelector(".container");
const hamburger = document.querySelector(".hamburger");
const lists = document.querySelectorAll(".navlist a");


let bgN;
const images = [
    "images/0.jpg",
    "images/1.jpg"
]

function getBgN() {
    return Math.floor(Math.random() * 2);
}

bgN = getBgN();
container.style.backgroundImage = `url('${images[bgN]}')`;

if (bgN > 0 ) {
    container.classList.add("light");
    container.classList.remove("dark");
}
else {
    container.classList.add("dark");
    container.classList.remove("light");
}





hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
});

lists.forEach((list) => {
    list.addEventListener("click", () => {
        hamburger.classList.remove("active");
    });
});







const sectionBackgrounds = {
    "#about" : {
        dark: "url('images/about_dark.png')",
        light: "url('images/about_light.png')"
    },
    "#projects" : {
        dark: "url('images/project_dark.png')",
        light: "url('images/project_light.png')"
    },
    "#contact" : {
        dark: "url('images/contact_dark.png')",
        light: "url('images/contact_light.png')"
    }
}


let currentTheme = localStorage.getItem("theme") || "dark";
const themeToggle = document.querySelector(".theme-checkbox");
themeToggle.checked = currentTheme === "dark";

updateBackground();

themeToggle.addEventListener("change", () => {
    currentTheme = themeToggle.checked ? 'dark' : "light" ;
    localStorage.setItem("theme", currentTheme);
    updateBackground()
})


function updateBackground() {
    const hash = location.hash || "#home";
    
    if(sectionBackgrounds[hash]) {
        container.style.backgroundImage = sectionBackgrounds[hash][currentTheme];
        container.classList.remove("light", "dark");
        container.classList.add(currentTheme);
    }
    else if (hash === "#home") {
        bgN = getBgN();
        container.style.backgroundImage = `url('${images[bgN]}')`;

        if (bgN > 0 ) {
           container.classList.add("light");
           container.classList.remove("dark");
           }
        else {
            container.classList.add("dark");
             container.classList.remove("light");
        }
    }
}

if(sectionBackgrounds[location.hash]) {
    updateBackground();
}

window.addEventListener("hashchange", updateBackground)







 const cards = document.querySelectorAll(".project");

cards.forEach((card) => {
     const baseURL = card.dataset.repo ;

 



 const files = {
    html : "index.html",
    css : "style.css",
    js : "script.js"
 };

 const output = card.querySelector(".code");
 const copybtn = card.querySelector(".copy");

 const cache = {};
 let current = "html";

 async function showCode(type) {
    current = type;
    output.textContent = "Loading...";

    for(const name in files) {
        card.querySelector("button." + name).classList.toggle("active", name === type);        
    }

    try {
        if(!(type in cache)) {
            const response = await fetch(baseURL + files[type])
            if(!response.ok) throw new Error(response.status);
            cache[type] = await response.text()
            
        }
        if (current !== type) return;
        output.textContent = cache[type];
    }
    catch (error) {
        if (current !== type) return;
        output.textContent = "Couldn't load " + files[type]+ " | " + error;
    }
 }

 for (const name in files) {
    card.querySelector("button." + name).addEventListener("click", () => showCode(name));
 }

 copybtn.addEventListener("click", async () => {
    if(!(current in cache)) return;
    try {
        await navigator.clipboard.writeText(cache[current]);
        card.querySelector('.tcopy').textContent = " COPIED";
    }
    catch (error) {
        card.querySelector('.tcopy').textContent = " FAILED";
    }
    setTimeout(() => {
        card.querySelector('.tcopy').textContent = " COPY";
    }, 1500);
 })

 showCode("html");
 })