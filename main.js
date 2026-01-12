// 1. ===== HEADER & NAVIGATION =====
const topHeader = document.createElement("header");
topHeader.style.cssText = `
 background: #384f6bff;
color: white;
padding: 18px;
font-size: 24px;
text-align: center;
position: sticky;
top: 0;
z-index: 1000;

`;
topHeader.innerText = "js Assignment";
document.body.appendChild(topHeader);

const toggleIcon = document.createElement("span");
toggleIcon.innerHTML = "☰";
toggleIcon.style.cssText = `
  position: absolute;
  left: 20px;
  top: 15px;
  font-size: 30px;
  cursor: pointer;
`;
topHeader.appendChild(toggleIcon);

const mainNav = document.createElement("nav");
mainNav.style.cssText = `
  background: #5d619fff;
  padding: 12px;
  display: flex;
  justify-content: center;
  gap: 20px;
  color: white;
`;
document.body.appendChild(mainNav);

const navItems = [
  { title: "Home", key: "home" },
  { title: "Chapters", key: "chapters" },
  { title: "Contact", key: "contact" },
  { title: "About", key: "about" }
];

navItems.forEach(item => {
  const navBtn = document.createElement("span");
  navBtn.innerText = item.title;
  navBtn.className = "nav-link";
  navBtn.onclick = () => renderSection(item.key);
  mainNav.appendChild(navBtn);
});

// 2. ===== SIDEBAR MENU =====
const slideMenu = document.createElement("aside");
slideMenu.style.cssText = `
  position: fixed;
  top: 0;
  left: -260px;
  width: 250px;
  height: 100%;
  background: #48738dff;
  color: white;
  padding-top: 80px;
  transition: .4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 999;
  box-shadow: 5px 0 15px rgba(65, 78, 104, 0.3);
`;
document.body.appendChild(slideMenu);

let isOpen = false;
toggleIcon.onclick = () => {
  slideMenu.style.left = isOpen ? "-260px" : "0";
  isOpen = !isOpen;
};

navItems.forEach(item => {
  const sideItem = document.createElement("div");
  sideItem.innerText = item.title;
  sideItem.className = "side-item";
  sideItem.onclick = () => {
    renderSection(item.key);
    slideMenu.style.left = "-260px";
    isOpen = false;
  };
  slideMenu.appendChild(sideItem);
});

// 3. ===== MAIN CONTENT AREA =====
const mainArea = document.createElement("main");
mainArea.style.padding = "20px";
document.body.appendChild(mainArea);

const contentBox = document.createElement("div");
contentBox.id = "contentBox";
mainArea.appendChild(contentBox);

// 4. ===== FOOTER =====
const bottomFooter = document.createElement("footer");
bottomFooter.style.cssText = `
  padding: 15px;
  background: #8fabd5ff;
  color: white;
  text-align: center;
  margin-top: 40px;
  position:fixed;
  right:0;
  left:0;
  bottom:0;
  border-top: 3px solid #8fabd5ff;
`;
bottomFooter.innerText = "@ MR DHiiG";
document.body.appendChild(bottomFooter);

// 5. ===== PAGE RENDER LOGIC =====
function renderSection(section) {
  contentBox.innerHTML = "";
  contentBox.className = "fade-in";

  if (section === "home") {
    contentBox.innerHTML = `
      <div style="background:linear-gradient(darkred); color:white; padding:30px; border-radius:55px;">
        <h1>Welcome</h1>
        <p><br></p>
        <button onclick="renderSection('chapters')" style="margin-top:20px; background:skyblue; color:#185a9d;">Chapters</button>
      </div>
    `;
  }

  else if (section === "chapters") {
    contentBox.innerHTML = `
      <h2 style="margin-bottom:25px; color:#764ba2;"> Chapters</h2>
      <div class="chapter-grid">
        <div class="chapter-card" onclick="renderSection('ch7')">Chapter 7</div>
        <div class="chapter-card" onclick="renderSection('ch8')">Chapter 8</div>
        <div class="chapter-card" onclick="renderSection('ch9')">Chapter 9</div>
      </div>
    `;
  }

  else if (section === "courses") {
    contentBox.innerHTML = `
      <h2 style="color:#1976d2">Our Courses</h2>
      <ul>
        <li>HTML5 Basics & Semantic Web</li>
        <li>CSS3 Flexbox & Grid Styling</li>
        <li>JavaScript Essentials (ES6+)</li>
        <li>DOM Manipulation & Web APIs</li>
      </ul>
    `;
  }

  else if (section === "contact") {
    contentBox.innerHTML = `
      <h2>Contact Me</h2>
      <form id="contactForm">
        <input type="text" id="name" placeholder="Full Name" required>
        <input type="email" id="email" placeholder="Email Address" required>
        <textarea id="message" rows="4" placeholder="Your Message" required></textarea>
        <button type="submit" style="width:70%; margin-top:10px; background-color:black; border-radius: 40px;">Dir fariinta</button>
      </form>
    `;
    setTimeout(() => {
      document.getElementById("contactForm").onsubmit = (e) => {
        e.preventDefault();
        alert("Fariintaada waa la diray! Mahadsanid.");
        e.target.reset();
      };
    }, 0);
  }

 else if (section === "about") {
  contentBox.innerHTML = `
    <h2>About Me</h2>

    <div style="margin-top:20px; text-align:center;">
      <img src="dhiig.jpeg" alt="My Photo"
        style="
          width:200px;
          border-radius:10px;
          border:1px solid #ccc;
          margin-bottom:15px;
        ">

      <div style="
        text-align:left;
        max-width:400px;
        margin:0 auto;
        border:1px solid #d11919ff;
        padding:15px;
        background:black;
        color:white;
        border-radius: 30px 0px 30px 0px;
      ">
        <p><b>Name:</b> Xasan Maxamed Cali</p>
        <p><b>ID:</b> CS1500943</p>
        <p><b>University:</b> Jazeera University (Class B)</p>
        <p><b>Skills:</b> sharea and low,  Designer</p>
      </div>
    </div>
  `;
}


  // --- CHAPTER 7 ---
  else if (section === "ch7") {
    contentBox.innerHTML = `
      <h3> Objects</h3>
      <div class="btn-group">
        <button onclick="ch7_ex1()">Object</button>
        <button onclick="ch7_ex2()">Literal</button>
        <button onclick="ch7_ex3()">Constructor</button>
        <button onclick="ch7_ex4()">Class</button>
        <button onclick="ch7_ex5()">JSON</button> 
        <button style="margin:10px 0px 0px 0px;"onclick="ch7_ex6()">for...in</button>
      </div>
      <div id="ch7_output" class="output-box">Output....</div>
    `;
  }

  // --- CHAPTER 8 ---
  else if (section === "ch8") {
    contentBox.innerHTML = `
      <h3>Chapter 8: DOM Manipulation</h3>
      <div class="cols"><span>Ex 1: Change Color</span> <button onclick="ex8_1()">Run</button></div>
      <div class="cols"><span>Ex 2: Add Border</span> <button onclick="ex8_2()">Run</button></div>
      <div class="cols"><span>Ex 3: Change Text</span> <button onclick="ex8_9()">Run</button></div>
      <div class="cols"><span>Ex 4: Create Element</span> <button onclick="ex8_13()">Run</button></div>
      <div id="ex8_p1" style="padding:10px; margin-top:10px; border-radius:5px;">Output</div>
      <div id="ex8_create"></div>
    `;
  }

  // --- CHAPTER 9 ---
  else if (section === "ch9") {
    contentBox.innerHTML = `
      <h3>Chapter 9: Events</h3>
      <div class="cols">
        <button id="ch9_btn">Click Me</button>
        <div id="ch9_hover" class="hover-box">Hover Me</div>
      </div>
      <input type="text" id="ch9_input" placeholder="input">
      <p id="ch9_res" class="valid"></p>
    `;
    setTimeout(ch9_init, 0);
  }
}

// 6. ===== CHAPTER LOGIC FUNCTIONS =====
function ch7_ex1() {
  const car = { brand: "BMW", model: "2016" };
  document.getElementById("ch7_output").innerHTML = `Brand: ${car.brand}, Model: ${car.model}`;
}
function ch7_ex2() {
  const user = { name: "Xasan", role: "manager" };
  document.getElementById("ch7_output").innerText = `User: ${user.name} (${user.role})`;
}
function ch7_ex3() {
  function Person(n) { this.name = n; }
  const p = new Person("Xasan");
  document.getElementById("ch7_output").innerText = `Constructor Name: ${p.name}`;
}
function ch7_ex4() {
  class Animal { constructor(n) { this.name = n; } }
  const a = new Animal("cow");
  document.getElementById("ch7_output").innerText = `Class Animal: ${a.name}`;
}
function ch7_ex5() {
  const data = { id: 4, status: "Active" };
  document.getElementById("ch7_output").innerText = JSON.stringify(data);
}
function ch7_ex6() {
  const obj = { a: 6, b: 4 }; let s = "";
  for(let k in obj) s += `${k}:${obj[k]} `;
  document.getElementById("ch7_output").innerText = s;
}

function ex8_1() {
  const el = document.getElementById("ex8_p1");
  el.style.backgroundColor = "#764ba2"; el.style.color = "dark blue";
}
function ex8_2() {
  document.getElementById("ex8_p1").style.border = "2px dashed red";
}
function ex8_9() {
  document.getElementById("ex8_p1").innerText = "qoraalka isbadal ayaa ku dhacay!";
}
function ex8_13() {
  const div = document.getElementById("ex8_create");
  const p = document.createElement("p");
  p.innerText = "New Element Created!";
  div.appendChild(p);
}

function ch9_init() {
  document.getElementById("ch9_btn").onclick = () => alert("Clicked!");
  const h = document.getElementById("ch9_hover");
  h.onmouseover = () => h.style.background = "#437dceff";
  h.onmouseout = () => h.style.background = "#333";
  document.getElementById("ch9_input").oninput = (e) => {
    document.getElementById("ch9_res").innerText = "Typing: " + e.target.value;
  };
}

const style = document.createElement("style");
style.innerHTML = `
* {
  box-sizing: border-box;
  font-family: Arial, Helvetica, sans-serif;
  margin: 0;
  padding: 0;
}

body {
  background: #000000ff;
  color: #222;
}

/* Main Box */
#contentBox {
  max-width: 850px;
  width: 95%;
  margin: 30px auto;
  background: #8b0b0bff;
  padding: 30px;
  border-radius: 40px 40px 0px 0px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  text-align: center;
}

/* Nav */
.nav-link {
  cursor: pointer;
  padding: 6px 12px;
  font-weight: 500;
  color: #333;
}
.nav-link:hover {
  color: #2563eb;
}

/* Sidebar */
.side-item {
  padding: 14px 20px;
  border-bottom: 1px solid #e5e7eb;
  cursor: pointer;
}
.side-item:hover {
  background: #f3f4f6;
  color: #2563eb;
}

/* Cards */
.chapter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 20px;
}

.chapter-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  padding: 25px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}
.chapter-card:hover {
  border-color: #2563eb;
  color: #2563eb;
}

/* Rows */
.cols {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9fafb;
  padding: 14px 18px;
  margin: 10px 0;
  border-radius: 8px;
  border-left: 4px solid #2563eb;
}

/* Buttons */
button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}
button:hover {
  background: #1e40af;
}

/* Inputs */
input, textarea {
  width: 100%;
  padding: 11px;
  margin: 10px 0;
  border: 1px solid #d1d5db;
  border-radius: 6px;
}
input:focus, textarea:focus {
  outline: none;
  border-color: #2563eb;
}

/* Output */
.output-box {
  background: #f9fafb;
  padding: 18px;
  border-radius: 8px;
  margin-top: 20px;
  border: 1px dashed #9ca3af;
}

/* Small Box */
.hover-box {
  width: 120px;
  height: 45px;
  background: #374151;
  color: white;
  line-height: 45px;
  border-radius: 6px;
  cursor: pointer;
}
.hover-box:hover {
  background: #2563eb;
}

/* Lists */
ul li {
  list-style: none;
  background: #ffffff;
  margin: 10px 0;
  padding: 14px;
  border-radius: 6px;
  border-left: 4px solid #2563eb;
}

/* Info */
.info-card {
  background: #f9fafb;
  padding: 18px;
  border-radius: 8px;
  line-height: 1.8;
}
`;
document.head.appendChild(style);
