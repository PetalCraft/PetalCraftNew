const PASSWORD = "OneTwoOne";

function checkPass() {
  const pw = document.getElementById("pwd").value;
  if (pw === PASSWORD) {
    window.location.href = "Sample2.html";
  } else {
    document.getElementById("msg").textContent = "Wrong password!";
  }
}
