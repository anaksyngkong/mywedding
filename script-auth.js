let currentUser = null;
let state = null;

function getUsers() { return JSON.parse(localStorage.getItem("users")) || {}; }
function saveUsers(users) { localStorage.setItem("users", JSON.stringify(users)); }

function register() {
  const users = getUsers();
  users[regEmail.value] = { password: regPassword.value, state: { totalBudget:0, items:{} } };
  saveUsers(users);
  alert("Berhasil daftar");
  showLogin();
}

function login() {
  const users = getUsers();
  const user = users[loginEmail.value];
  if(!user || user.password !== loginPassword.value) return alert("Login gagal");

  currentUser = loginEmail.value;
  state = user.state;
  showOnly("appPage");
  render(); // render dashboard
}

function logout() {
  const users = getUsers();
  users[currentUser].state = state;
  saveUsers(users);
  currentUser = null;
  showLogin();
}

function showOnly(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function showLogin(){ showOnly("loginPage"); }
function showRegister(){ showOnly("registerPage"); }
