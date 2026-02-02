let pin = document.getElementById("pin")
let loginBtn = document.getElementById("loginBtn")
let userId = document.getElementById("userId")
let error = document.getElementById("error")
let loginPart = document.getElementById("loginPart")
// -------------------------------------------------
let homePage = document.getElementById("homePage")
// --------------------------------------------------------

loginBtn.addEventListener('click', () => {
  if (userId.value == '1234' && pin.value == '1234') {
    loginPart.style.display="none"
homePage.style.display="block"
  } else if (userId.value == "" || pin.value == "") {
    error.style.display= "block"
  } else {
    error.style.display = "block"
  }
})
