
const helloButton = document.getElementById("helloButton");

helloButton.addEventListener("click", function() {
  alert("My Cafeへようこそ！ゆっくりお過ごしください☕");
});

// メニュー開閉機能
const menuButton = document.getElementById("menuButton");
const menuList = document.getElementById("menuList");

menuButton.addEventListener("click", function() {
  menuList.classList.toggle("hidden");

  if (menuList.classList.contains("hidden")) {
    menuButton.textContent = "メニューを見る ▼";
  } else {
    menuButton.textContent = "メニューを閉じる ▲";
  }
});

const colorButton = document.getElementById("colorButton");

colorButton.addEventListener("click", function() {
  document.body.classList.toggle("color-change");
});

const submitButton = document.getElementById("submitButton");
const userName = document.getElementById("userName");
const message = document.getElementById("message");

submitButton.addEventListener("click", function() {
  if (userName.value === "") {
    message.textContent = "お名前を入力してください！";
  } else {
    message.textContent = userName.value + "さん、こんにちは！";
  }
});
