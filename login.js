/* Opening screen: Admin, SLT Team Member or Visitor */
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    .gate{width:min(420px,92vw);border:0;border-top:6px solid #C2A23E;border-radius:14px;padding:28px;text-align:center;color:#172c20}
    .gate::backdrop{background:rgba(0,56,123,.94)}
    .gate h2{color:#00387B;font-weight:800;font-size:1.5rem}
    .gate button,.gate input{display:block;width:100%;margin-top:12px;padding:12px;border-radius:8px;font-size:16px}
    .gate button{border:2px solid #00387B;background:#fff;color:#00387B;font-weight:600}
    .gate button.main{background:#00387B;color:#fff}
    .gate input{border:1px solid #888}
    .gate [role=alert]{color:#b00020;margin:12px 0 0}
  </style>`);

  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="gate" aria-labelledby="gateTitle">
      <h2 id="gateTitle">Welcome to SLT</h2>
      <div id="roles">
        <p>How would you like to enter?</p>
        <button type="button" data-role="admin">Admin</button>
        <button type="button" data-role="member">SLT Team Member</button>
        <button type="button" data-role="visitor" class="main">Visitor</button>
      </div>
      <form id="loginForm" hidden>
        <input id="email" type="email" placeholder="School email" aria-label="School email" autocomplete="username" required>
        <input id="password" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" required>
        <p role="alert" id="loginError"></p>
        <button class="main" id="loginBtn">Log in</button>
        <button type="button" id="back">Back</button>
      </form>
    </dialog>`);

  const $ = s => document.querySelector(s);
  const gate = $(".gate"), roles = $("#roles"), form = $("#loginForm"), error = $("#loginError");
  let wanted = "";

  const showForm = show => {
    form.hidden = !show;
    roles.hidden = show;
    error.textContent = "";
    $("#gateTitle").textContent = !show ? "Welcome to SLT" : wanted === "admin" ? "Admin login" : "SLT Member login";
  };

  roles.onclick = e => {
    const role = e.target.dataset.role;
    if (!role) return;
    if (role === "visitor") return gate.close();
    wanted = role;
    showForm(true);
    $("#email").focus();
  };
  $("#back").onclick = () => showForm(false);
  // Closing the screen (Visitor or the Esc key) means visitor
  gate.addEventListener("close", () => sessionStorage.setItem("slt-seen", "yes"));

  form.onsubmit = async e => {
    e.preventDefault();
    const email = $("#email").value.trim().toLowerCase();
    if (!email.endsWith(SLT_CONFIG.domain)) {
      error.textContent = `Use your ${SLT_CONFIG.domain} email.`;
      return;
    }
    $("#loginBtn").disabled = true;
    try {
      const db = sltClient();
      const { data, error: bad } = await db.auth.signInWithPassword({ email, password: $("#password").value });
      if (bad) throw new Error("Could not log in. Check your email and password.");
      const { data: me } = await db.from("profiles").select("role").eq("id", data.user.id).single();
      // Admins may open both areas; members only the member area
      if (!me || (wanted === "admin" && me.role !== "admin")) {
        await db.auth.signOut();
        throw new Error("This account does not have access to that area.");
      }
      location.href = "./dashboard.html?area=" + wanted;
    } catch (err) {
      error.textContent = err.message;
    }
    $("#loginBtn").disabled = false;
  };

  // A "Login" link in the navbar reopens the screen
  const link = document.createElement("a");
  link.className = "nav-link";
  link.href = "#";
  link.textContent = "Login";
  link.onclick = e => { e.preventDefault(); showForm(false); gate.showModal(); };
  $(".slt-links")?.append(link);

  if (!sessionStorage.getItem("slt-seen")) gate.showModal();
})();