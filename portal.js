// const $ = id => document.getElementById(id);
// const leave = () => location.replace("./index.html");
// const fail = e => { if (!e) return false; $("error").textContent = e.message; $("error").hidden = false; setTimeout(() => $("error").hidden = true, 6000); return true; };
// function el(tag, cls, text, parent) {
//   const n = document.createElement(tag);
//   if (cls) n.className = cls;
//   if (text) n.textContent = text; // textContent keeps typed code from running
//   parent?.append(n);
//   return n;
// }
// const isOnline = p => p.last_seen && Date.now() - new Date(p.last_seen) < 70000;
// const time = t => new Date(t).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// // Checks the login, then returns the database and your profile
// async function start() {
//   const db = sltClient();
//   const { data: { user } } = await db.auth.getUser();
//   const { data: me } = user ? await db.from("profiles").select("*").eq("id", user.id).single() : {};
//   if (!me || me.role === "pending") { leave(); throw new Error("Please log in."); }
//   $("logout").onclick = async () => { await db.auth.signOut(); leave(); };
//   await db.rpc("ping");
//   setInterval(() => db.rpc("ping"), 30000);
//   return { db, me };
// }

const $ = id => document.getElementById(id);
const leave = () => location.replace("./index.html");
const fail = e => { if (!e) return false; $("error").textContent = e.message; $("error").hidden = false; setTimeout(() => $("error").hidden = true, 6000); return true; };
function el(tag, cls, text, parent) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text; // textContent keeps typed code from running
  parent?.append(n);
  return n;
}
const isOnline = p => p.last_seen && Date.now() - new Date(p.last_seen) < 70000;
const time = t => new Date(t).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// Checks the login, then returns the database and your profile
async function start() {
  const db = sltClient();
  const { data: { user } } = await db.auth.getUser();
  const { data: me } = user ? await db.from("profiles").select("*").eq("id", user.id).single() : {};
  if (!me || me.role === "pending") { leave(); throw new Error("Please log in."); }
  $("logout").onclick = async () => { await db.auth.signOut(); leave(); };
  await db.rpc("ping");
  setInterval(() => db.rpc("ping"), 30000);
  return { db, me };
}