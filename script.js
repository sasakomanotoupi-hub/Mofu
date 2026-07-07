function sendMessage() {
    let input = document.getElementById("message");
    let chat = document.getElementById("chat");

    if (input.value === "") {
        return;
    }

    let p = document.createElement("p");
    p.textContent = "mofu：" + input.value;

    chat.appendChild(p);

    input.value = "";
}