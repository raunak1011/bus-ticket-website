// navbar.js - safe insertion (no document.write)
(function () {
  // build navbar HTML
  const navHtml = `
  <nav class="top-nav">
    <div class="logo"><h1>RK Tech</h1></div>

    <div class="nav-links">
      <a href="index.html">Home</a>
      <a href="#">About</a>
      <a href="#">Services</a>
      <a href="#">Contact</a>
      <a href="my-bookings.html">My Bookings</a>
    </div>

    <!-- used by JS to show name (kept visible but may be toggled) -->
    <span id="userWelcome" style="display:none;"></span>

    <div class="profile-area">
      <div id="profileBtn" class="profile-btn">Login ▼</div>

      <div id="profileMenu" class="profile-menu" aria-hidden="true">
          <a href="profile.html">My Profile</a>
          <a href="my-bookings.html">My Bookings</a>
          <a href="#" id="logoutBtn">Logout</a>
      </div>
    </div>

    <div class="buttons" id="authButtons">
      <button onclick="window.location.href='login.html'">Login</button>
      <button onclick="window.location.href='signup.html'">Sign Up</button>
    </div>
  </nav>
  `;

  // insert navbar at top of body in a safe way
  function insertNavbar() {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = navHtml;
    // insert before first child so it appears at top
    document.body.insertBefore(wrapper, document.body.firstChild);

    // now wire up behavior
    setupNavbar();
  }

  function setupNavbar() {
    const fullname = localStorage.getItem("fullname");
    const profileBtn = document.getElementById("profileBtn");
    const authButtons = document.getElementById("authButtons");
    const profileMenu = document.getElementById("profileMenu");
    const userWelcome = document.getElementById("userWelcome");

    if (fullname) {
      profileBtn.innerText = fullname.split(" ")[0] + " ▼";
      if (authButtons) authButtons.style.display = "none";
      if (userWelcome) {
        userWelcome.innerText = "Hi, " + fullname.split(" ")[0];
        userWelcome.style.display = "inline-block";
      }
      profileMenu.setAttribute('aria-hidden','true'); // start hidden
    } else {
      // not logged
      if (profileMenu) profileMenu.style.display = "none";
      if (userWelcome) userWelcome.style.display = "none";
    }

    // toggle menu
    profileBtn.addEventListener("click", function (e) {
      // if not logged, go to login
      if (!localStorage.getItem("fullname")) {
        window.location.href = 'login.html';
        return;
      }
      const showing = profileMenu.classList.toggle("show-menu");
      profileMenu.setAttribute('aria-hidden', String(!showing));
    });

    // logout
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function (e) {
        e.preventDefault();
        localStorage.clear();
        window.location.href = "index.html";
      });
    }

    // click outside to close menu
    document.addEventListener("click", function (ev) {
      const target = ev.target;
      if (!target.closest('.profile-area')) {
        if (profileMenu && profileMenu.classList.contains('show-menu')) {
          profileMenu.classList.remove('show-menu');
          profileMenu.setAttribute('aria-hidden','true');
        }
      }
    });
  }

  // wait until DOM ready to insert (safe)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", insertNavbar);
  } else {
    insertNavbar();
  }
})();
