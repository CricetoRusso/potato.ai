function sendMessage() {
  const input = document.getElementById("userInput");
  const messages = document.getElementById("messages");
  const text = input.value.trim();
  if (text === "") return;

  const userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.textContent = text;
  messages.appendChild(userMsg);

  const typing = document.createElement("div");
  typing.className = "typing-indicator bot";
  typing.innerHTML = "<span></span><span></span><span></span>";
  messages.appendChild(typing);

  setTimeout(() => {
    typing.remove();
    const botMsg = document.createElement("div");
    botMsg.className = "message bot";
    botMsg.textContent = "patata";
    messages.appendChild(botMsg);
  }, 2000);

  input.value = "";
}

document.getElementById("userInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") sendMessage();
});

function toggleSettings() {
  const menu = document.getElementById("settingsMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

function changeTheme() {
  const theme = document.getElementById("themeSelect").value;
  document.body.className = theme === "dark" ? "dark" : "";
  document.getElementById("chat").className = theme === "dark" ? "chat-container dark" : "chat-container";
}

function changeLanguage() {
  const lang = document.getElementById("languageSelect").value;
  const input = document.getElementById("userInput");
  const button = document.querySelector("button");
  input.placeholder = lang === "en" ? "Type a message..." : "Scrivi un messaggio...";
  button.textContent = lang === "en" ? "Send" : "Invia";
}