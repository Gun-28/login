const CLIENT_ID =
  "1087514564110-5qd69bo972tquoi0c1m1vi0ae9132pqi.apps.googleusercontent.com";
let transactions = [];

// 1. Inisialisasi Google Login
window.onload = function () {
  google.accounts.id.initialize({
    client_id: CLIENT_ID,
    callback: handleCredentialResponse,
  });
  google.accounts.id.renderButton(document.getElementById("buttonDiv"), {
    theme: "outline",
    size: "large",
  });
};

// 2. Menangani Response Login
function handleCredentialResponse(response) {
  const responsePayload = decodeJwtResponse(response.credential);

  document.getElementById("login-page").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("user-name").innerText = responsePayload.name;
}

// Helper untuk decode Token Google
function decodeJwtResponse(token) {
  let base64Url = token.split(".")[1];
  let base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(window.atob(base64));
}

// 3. Logika Pengatur Keuangan
function addTransaction() {
  const desc = document.getElementById("desc").value;
  const amount = parseInt(document.getElementById("amount").value);

  if (desc && amount) {
    transactions.push({ desc, amount });
    updateUI();
    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
  }
}

function updateUI() {
  const list = document.getElementById("transaction-list");
  const totalEl = document.getElementById("total-balance");

  list.innerHTML = "";
  let total = 0;

  transactions.forEach((t) => {
    total += t.amount;
    list.innerHTML += `<li><span>${
      t.desc
    }</span> <b>Rp ${t.amount.toLocaleString()}</b></li>`;
  });

  totalEl.innerText = `Rp ${total.toLocaleString()}`;
}

function logout() {
  location.reload(); // Sederhananya kita reload untuk logout di demo ini
}
