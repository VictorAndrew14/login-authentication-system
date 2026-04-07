const form = document.querySelector("#form");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;
    const mesageError = document.querySelector(".mesage-error")
    const mesageV = document.querySelector(".mesage-v")

    if (!email || !password ){
        mesageError.innerText = "Fill in the fields...";
    } else {
        mesageV.innerText = "Login Created";
    }
});