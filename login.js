// /* Opening screen: Admin, SLT Team Member or Visitor */
// (() => {
//   document.head.insertAdjacentHTML("beforeend", `<style>
//     .gate{width:min(420px,92vw);border:0;border-top:6px solid #C2A23E;border-radius:14px;padding:28px;text-align:center;color:#172c20}
//     .gate::backdrop{background:rgba(0,56,123,.94)}
//     .gate h2{color:#00387B;font-weight:800;font-size:1.5rem}
//     .gate button,.gate input{display:block;width:100%;margin-top:12px;padding:12px;border-radius:8px;font-size:16px}
//     .gate button{border:2px solid #00387B;background:#fff;color:#00387B;font-weight:600}
//     .gate button.main{background:#00387B;color:#fff}
//     .gate input{border:1px solid #888}
//     .gate [role=alert]{color:#b00020;margin:12px 0 0}
//   </style>`);

//   document.body.insertAdjacentHTML("beforeend", `
//     <dialog class="gate" aria-labelledby="gateTitle">
//       <h2 id="gateTitle">Welcome to SLT</h2>
//       <div id="roles">
//         <p>How would you like to enter?</p>
//         <button type="button" data-role="admin">Admin</button>
//         <button type="button" data-role="member">SLT Team Member</button>
//         <button type="button" data-role="visitor" class="main">Visitor</button>
//       </div>
//       <form id="loginForm" hidden>
//         <input id="fullName" placeholder="Full name" aria-label="Full name" maxlength="60" hidden>
//         <input id="email" type="email" placeholder="School email" aria-label="School email" autocomplete="username" required>
//         <input id="password" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" minlength="8" required>
//         <p role="alert" id="loginError"></p>
//         <button class="main" id="loginBtn">Log in</button>
//         <button type="button" id="signup">New member? Create account</button>
//         <button type="button" id="back">Back</button>
//       </form>
//     </dialog>`);

//   const $ = s => document.querySelector(s);
//   const gate = $(".gate"), roles = $("#roles"), form = $("#loginForm"), error = $("#loginError");
//   let wanted = "";

//   let creating = false;
//   const setMode = on => {
//     creating = on;
//     $("#fullName").hidden = !on;
//     $("#fullName").required = on;
//     $("#loginBtn").textContent = on ? "Create account" : "Log in";
//     $("#signup").textContent = on ? "I already have an account" : "New member? Create account";
//     error.textContent = "";
//   };
//   $("#signup").onclick = () => setMode(!creating);

//   const showForm = show => {
//     setMode(false);
//     $("#signup").hidden = wanted === "admin";
//     form.hidden = !show;
//     roles.hidden = show;
//     error.textContent = "";
//     $("#gateTitle").textContent = !show ? "Welcome to SLT" : wanted === "admin" ? "Admin login" : "SLT Member login";
//   };

//   roles.onclick = e => {
//     const role = e.target.dataset.role;
//     if (!role) return;
//     if (role === "visitor") return gate.close();
//     wanted = role;
//     showForm(true);
//     $("#email").focus();
//   };
//   $("#back").onclick = () => showForm(false);
//   // Closing the screen (Visitor or the Esc key) means visitor
//   gate.addEventListener("close", () => sessionStorage.setItem("slt-seen", "yes"));

//   form.onsubmit = async e => {
//     e.preventDefault();
//     const email = $("#email").value.trim().toLowerCase();
//     if (!email.endsWith(SLT_CONFIG.domain)) {
//       error.textContent = `Use your ${SLT_CONFIG.domain} email.`;
//       return;
//     }
//     $("#loginBtn").disabled = true;
//     try {
//       const db = sltClient();
//       if (creating) {
//         const { error: failed } = await db.auth.signUp({ email, password: $("#password").value,
//           options: { data: { full_name: $("#fullName").value.trim() } } });
//         if (failed) throw new Error("Could not create account: " + failed.message);
//         await db.auth.signOut();
//         throw new Error("Account created. Wait for the admin to approve it, then log in.");
//       }
//       const { data, error: bad } = await db.auth.signInWithPassword({ email, password: $("#password").value });
//       if (bad) throw new Error("Could not log in: " + bad.message);
//       const { data: me, error: noRow } = await db.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
//       if (noRow) throw new Error("Could not read your role: " + noRow.message);
//       // Admins may open both areas; members only the member area
//       if (!me || me.role === "pending" || (wanted === "admin" && me.role !== "admin")) {
//         await db.auth.signOut();
//         throw new Error(me?.role === "pending" ? "Waiting for admin approval." : "This account does not have access to that area.");
//       }
//       location.href = "./dashboard.html?area=" + wanted;
//     } catch (err) {
//       error.textContent = err.message;
//     }
//     $("#loginBtn").disabled = false;
//   };

//   // A "Login" link in the navbar reopens the screen
//   const link = document.createElement("a");
//   link.className = "nav-link";
//   link.href = "#";
//   link.textContent = "Login";
//   link.onclick = e => { e.preventDefault(); showForm(false); gate.showModal(); };
//   $(".slt-links")?.append(link);

//   if (!sessionStorage.getItem("slt-seen")) gate.showModal();
// })();

















// /* Opening screen: Admin, SLT Team Member or Visitor */
// (() => {
//   document.head.insertAdjacentHTML("beforeend", `<style>
//     .gate{width:min(420px,92vw);border:0;border-top:6px solid #C2A23E;border-radius:14px;padding:28px;text-align:center;color:#172c20}
//     .gate::backdrop{background:rgba(0,56,123,.94)}
//     .gate h2{color:#00387B;font-weight:800;font-size:1.5rem}
//     .gate button,.gate input{display:block;width:100%;margin-top:12px;padding:12px;border-radius:8px;font-size:16px}
//     .gate button{border:2px solid #00387B;background:#fff;color:#00387B;font-weight:600}
//     .gate button.main{background:#00387B;color:#fff}
//     .gate input{border:1px solid #888}
//     .gate [role=alert]{color:#b00020;margin:12px 0 0}
//   </style>`);

//   document.body.insertAdjacentHTML("beforeend", `
//     <dialog class="gate" aria-labelledby="gateTitle">
//       <h2 id="gateTitle">Welcome to SLT</h2>
//       <div id="roles">
//         <p>How would you like to enter?</p>
//         <button type="button" data-role="admin">Admin</button>
//         <button type="button" data-role="member">SLT Team Member</button>
//         <button type="button" data-role="visitor" class="main">Visitor</button>
//       </div>
//       <form id="loginForm" hidden>
//         <input id="fullName" placeholder="Full name" aria-label="Full name" maxlength="60" hidden>
//         <input id="email" type="email" placeholder="School email" aria-label="School email" autocomplete="username" required>
//         <input id="password" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" minlength="8" required>
//         <p role="alert" id="loginError"></p>
//         <button class="main" id="loginBtn">Log in</button>
//         <button type="button" id="signup">New member? Create account</button>
//         <button type="button" id="back">Back</button>
//       </form>
//     </dialog>`);

//   const $ = s => document.querySelector(s);
//   const gate = $(".gate"), roles = $("#roles"), form = $("#loginForm"), error = $("#loginError");
//   let wanted = "";

//   let creating = false;
//   const setMode = on => {
//     creating = on;
//     $("#fullName").hidden = !on;
//     $("#fullName").required = on;
//     $("#loginBtn").textContent = on ? "Create account" : "Log in";
//     $("#signup").textContent = on ? "I already have an account" : "New member? Create account";
//     error.textContent = "";
//   };
//   $("#signup").onclick = () => setMode(!creating);

//   const showForm = show => {
//     setMode(false);
//     $("#signup").hidden = wanted === "admin";
//     form.hidden = !show;
//     roles.hidden = show;
//     error.textContent = "";
//     $("#gateTitle").textContent = !show ? "Welcome to SLT" : wanted === "admin" ? "Admin login" : "SLT Member login";
//   };

//   roles.onclick = e => {
//     const role = e.target.dataset.role;
//     if (!role) return;
//     if (role === "visitor") return gate.close();
//     wanted = role;
//     showForm(true);
//     $("#email").focus();
//   };
//   $("#back").onclick = () => showForm(false);
//   // Closing the screen (Visitor or the Esc key) means visitor
//   gate.addEventListener("close", () => sessionStorage.setItem("slt-seen", "yes"));

//   form.onsubmit = async e => {
//     e.preventDefault();
//     const email = $("#email").value.trim().toLowerCase();
//     if (!email.endsWith(SLT_CONFIG.domain)) {
//       error.textContent = `Use your ${SLT_CONFIG.domain} email.`;
//       return;
//     }
//     $("#loginBtn").disabled = true;
//     try {
//       const db = sltClient();
//       if (creating) {
//         const { error: failed } = await db.auth.signUp({ email, password: $("#password").value,
//           options: { data: { full_name: $("#fullName").value.trim() } } });
//         if (failed) throw new Error("Could not create account: " + failed.message);
//         await db.auth.signOut();
//         throw new Error("Account created. Wait for the admin to approve it, then log in.");
//       }
//       const { data, error: bad } = await db.auth.signInWithPassword({ email, password: $("#password").value });
//       if (bad) throw new Error("Could not log in: " + bad.message);
//       const { data: me, error: noRow } = await db.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
//       if (noRow) throw new Error("Could not read your role: " + noRow.message);
//       // Admins may open both areas; members only the member area
//       if (!me || me.role === "pending" || (wanted === "admin" && me.role !== "admin")) {
//         await db.auth.signOut();
//         throw new Error(me?.role === "pending" ? "Waiting for admin approval." : "This account does not have access to that area.");
//       }
//       location.href = wanted === "admin" ? "./admin.html" : "./members.html";
//     } catch (err) {
//       error.textContent = err.message;
//     }
//     $("#loginBtn").disabled = false;
//   };

//   // A "Login" link in the navbar reopens the screen
//   const link = document.createElement("a");
//   link.className = "nav-link";
//   link.href = "#";
//   link.textContent = "Login";
//   link.onclick = e => { e.preventDefault(); showForm(false); gate.showModal(); };
//   $(".slt-links")?.append(link);

//   if (!sessionStorage.getItem("slt-seen")) gate.showModal();
// })();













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
    .gate .pass{position:relative}.gate .pass input{padding-right:48px}
    .gate .pass button{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:40px;margin:0;padding:8px;border:0;background:none}
    .gate [role=alert]{color:#b00020;margin:12px 0 0}
    .slt-login{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-left:8px;padding:11px 22px;border:2px solid #00387B;border-radius:30px;background:#00387B;color:#fff;font-size:15px;font-weight:600;text-decoration:none;white-space:nowrap;transition:.25s}
    .slt-login:hover{background:#fff;color:#00387B;box-shadow:0 5px 15px rgba(0,56,123,.2)}
    @media(max-width:991px){.slt-login{margin:10px 0 0}}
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
        <input id="fullName" placeholder="Full name" aria-label="Full name" maxlength="60" hidden>
        <input id="email" type="email" placeholder="School email" aria-label="School email" autocomplete="username" required>
        <div class="pass"><input id="password" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" minlength="8" required><button type="button" id="eye" aria-label="Show password"><i class="fa-solid fa-eye"></i></button></div>
        <p role="alert" id="loginError"></p>
        <button class="main" id="loginBtn">Log in</button>
        <button type="button" id="signup">New member? Create account</button>
        <button type="button" id="back">Back</button>
      </form>
    </dialog>`);

  const $ = s => document.querySelector(s);
  const gate = $(".gate"), roles = $("#roles"), form = $("#loginForm"), error = $("#loginError");
  let wanted = "";

  let creating = false;
  const setMode = on => {
    creating = on;
    $("#fullName").hidden = !on;
    $("#fullName").required = on;
    $("#loginBtn").textContent = on ? "Create account" : "Log in";
    $("#signup").textContent = on ? "I already have an account" : "New member? Create account";
    error.textContent = "";
  };
  $("#signup").onclick = () => setMode(!creating);

  const reveal = on => {
    $("#password").type = on ? "text" : "password";
    $("#eye i").className = on ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
    $("#eye").setAttribute("aria-label", on ? "Hide password" : "Show password");
  };
  $("#eye").onclick = () => reveal($("#password").type === "password");

  const showForm = show => {
    reveal(false);
    setMode(false);
    $("#signup").hidden = wanted === "admin";
    form.hidden = !show;
    roles.hidden = show;
    error.textContent = "";
    $("#gateTitle").textContent = !show ? "Welcome to SLT" : wanted === "admin" ? "Admin login" : "SLT Member login";
  };

  roles.onclick = async e => {
    const role = e.target.dataset.role;
    if (!role) return;
    if (role === "visitor") return gate.close();
    wanted = role;
    // Already logged in on this device? Go straight in, no password again
    try {
      const db = sltClient();
      const { data: { session } } = await db.auth.getSession();
      if (session) {
        const { data: me } = await db.from("profiles").select("role").eq("id", session.user.id).maybeSingle();
        if (me && (me.role === "admin" || (role === "member" && me.role === "member"))) {
          location.href = role === "admin" ? "./admin.html" : "./members.html";
          return;
        }
      }
    } catch {}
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
      if (creating) {
        const { error: failed } = await db.auth.signUp({ email, password: $("#password").value,
          options: { data: { full_name: $("#fullName").value.trim() } } });
        if (failed) throw new Error("Could not create account: " + failed.message);
        await db.auth.signOut();
        throw new Error("Account created. Wait for the admin to approve it, then log in.");
      }
      const { data, error: bad } = await db.auth.signInWithPassword({ email, password: $("#password").value });
      if (bad) throw new Error("Could not log in: " + bad.message);
      const { data: me, error: noRow } = await db.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
      if (noRow) throw new Error("Could not read your role: " + noRow.message);
      // Admins may open both areas; members only the member area
      if (!me || me.role === "pending" || (wanted === "admin" && me.role !== "admin")) {
        await db.auth.signOut();
        throw new Error(me?.role === "pending" ? "Waiting for admin approval." : "This account does not have access to that area.");
      }
      location.href = wanted === "admin" ? "./admin.html" : "./members.html";
    } catch (err) {
      error.textContent = err.message;
    }
    $("#loginBtn").disabled = false;
  };

  // A "Sign In" button in the navbar reopens the screen
  const link = document.createElement("a");
  link.className = "slt-login";
  link.href = "#";
  link.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Sign In';
  link.onclick = e => { e.preventDefault(); showForm(false); gate.showModal(); };
  $(".slt-links")?.append(link);

  if (!sessionStorage.getItem("slt-seen")) gate.showModal();
})();