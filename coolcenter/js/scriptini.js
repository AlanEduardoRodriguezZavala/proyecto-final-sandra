  const form = document.querySelector(".formulario");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const pass1 = document.getElementById("password").value;
        const pass2 = document.getElementById("password2").value;

        if (pass1 !== pass2) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        alert("Registro exitoso.");
        form.submit();
        });
        
    const menu = document.getElementById("menu-draggable");

let offsetX = 0, offsetY = 0;
let isDragging = false;

menu.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - menu.offsetLeft;
    offsetY = e.clientY - menu.offsetTop;
});

document.addEventListener("mousemove", (e) => {
    if (isDragging) {
        menu.style.left = (e.clientX - offsetX) + "px";
        menu.style.top  = (e.clientY - offsetY) + "px";
    }
});

document.addEventListener("mouseup", () => {
    isDragging = false;
});



    



    