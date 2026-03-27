// ================= MENU TOGGLE =================
const menuBtn = document.getElementById("menu-btn");
const menuClose = document.getElementById("menu-close");
const navMenu = document.querySelector("nav .navigation ul");

if(menuBtn && menuClose && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.add("active");
  });

  menuClose.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
}

// ================= STICKY NAVBAR =================
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if(nav) nav.classList.toggle("sticky", window.scrollY > 50);
});

// ================= SMOOTH SCROLL =================
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function (e) {
    if(this.id === "login-open-btn") {
      e.preventDefault(); // Don't scroll for login button
      return;
    }
    
    // Close mobile menu if open
    if(navMenu && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
    }

    const id = this.getAttribute("href");
    if (id && id !== "#" && id.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(id);
      if(target) {
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  });
});

// ================= COURSE HOVER EFFECT =================
document.querySelectorAll(".courses").forEach(course => {
  course.addEventListener("mouseenter", () => {
    course.style.transform = "scale(1.05)";
    course.style.transition = "0.3s";
  });

  course.addEventListener("mouseleave", () => {
    course.style.transform = "scale(1)";
  });
});

// ================= SCROLL TO TOP BUTTON =================
const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "<i class='fas fa-arrow-up'></i>";
scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.width = "40px";
scrollBtn.style.height = "40px";
scrollBtn.style.background = "#FDC938";
scrollBtn.style.color = "#fff";
scrollBtn.style.border = "none";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.fontSize = "18px";
scrollBtn.style.display = "none";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.zIndex = "999";
scrollBtn.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
scrollBtn.style.display = "flex";
scrollBtn.style.alignItems = "center";
scrollBtn.style.justifyContent = "center";
scrollBtn.style.display = "none";
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = "flex";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ================= FORM VALIDATION =================
const submitBtn = document.querySelector("#registration .form .yellow");

if(submitBtn) {
  submitBtn.addEventListener("click", function (e) {
    e.preventDefault();

    let inputs = document.querySelectorAll("#registration .form input");

    let name = inputs[0].value.trim();
    let email = inputs[1].value.trim();
    let phone = inputs[2].value.trim();

    if (name === "" || email === "" || phone === "") {
      alert("Please fill all contact form fields!");
    } else if (!email.includes("@")) {
      alert("Enter a valid email!");
    } else if (phone.length < 10) {
      alert("Enter a valid phone number!");
    } else {
      alert("Form Submitted Successfully 🎉 We will contact you soon.");
      inputs[0].value = "";
      inputs[1].value = "";
      inputs[2].value = "";
    }
  });
}

// ================= COUNTDOWN TIMER =================
const daysEl = document.querySelectorAll(".date")[0];
const hoursEl = document.querySelectorAll(".date")[1];
const minutesEl = document.querySelectorAll(".date")[2];
const secondsEl = document.querySelectorAll(".date")[3];

if(daysEl && hoursEl && minutesEl && secondsEl) {
  const targetDate = new Date().getTime() + (10 * 24 * 60 * 60 * 1000);

  function updateCountdown() {
    const now = new Date().getTime();
    const gap = targetDate - now;

    if (gap < 0) return;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(gap / day);
    const h = Math.floor((gap % day) / hour);
    const m = Math.floor((gap % hour) / minute);
    const s = Math.floor((gap % minute) / second);

    daysEl.innerHTML = `${d} <br>Days`;
    hoursEl.innerHTML = `${h} <br>Hours`;
    minutesEl.innerHTML = `${m} <br>Minutes`;
    secondsEl.innerHTML = `${s} <br>Seconds`;
  }

  setInterval(updateCountdown, 1000);
}

// ================= COURSE FILTERING =================
const filterBtns = document.querySelectorAll('.filter-btn');
const courseItems = document.querySelectorAll('.courses.item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all
    filterBtns.forEach(b => b.classList.remove('active'));
    // Add to clicked
    btn.classList.add('active');

    const filterValue = btn.getAttribute('data-filter');

    courseItems.forEach(item => {
      if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ================= MODALS LOGIC =================
const loginModal = document.getElementById("login-modal");
const courseModal = document.getElementById("course-modal");

const loginOpenBtn = document.getElementById("login-open-btn");
const loginCloseBtn = document.getElementById("login-close-btn");
const courseCloseBtn = document.getElementById("course-close-btn");

// Login Modal Opens
if(loginOpenBtn && loginModal) {
  loginOpenBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'flex';
  });
}

if(loginCloseBtn) {
  loginCloseBtn.addEventListener('click', () => {
    loginModal.style.display = 'none';
  });
}

// Course Detail Modal logic
courseItems.forEach(item => {
  item.addEventListener('click', () => {
    const title = item.querySelector('h6').innerText;
    const price = item.querySelector('.star p').innerText;
    
    document.getElementById("modal-course-title").innerText = title;
    document.getElementById("modal-course-price").innerText = price;
    
    courseModal.style.display = 'flex';
  });
});

if(courseCloseBtn) {
  courseCloseBtn.addEventListener('click', () => {
    courseModal.style.display = 'none';
  });
}

// Global modal close on outside click
window.addEventListener('click', (e) => {
  if (e.target === loginModal) {
    loginModal.style.display = 'none';
  }
  if (e.target === courseModal) {
    courseModal.style.display = 'none';
  }
});

// Handle Login form
const loginForm = document.getElementById('login-form');
if(loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Logged in successfully!");
    loginModal.style.display = 'none';
    loginForm.reset();
  });
}

// ================= INITIALIZE AOS =================
if(typeof AOS !== 'undefined') {
  AOS.init({
    once: true,
    offset: 100
  });
}