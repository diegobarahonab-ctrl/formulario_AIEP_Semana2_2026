const form = document.getElementById("form-contacto");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
const inputMensaje = document.getElementById("mensaje");

const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");
const errorMensaje = document.getElementById("error-mensaje");

const estadoEnvio = document.getElementById("estado-envio");

// Eventos DOM adiciones (input y blur) para validar en tiempo real y al perder el foco
inputNombre.addEventListener("blur", validarFormulario);
inputCorreo.addEventListener("blur", validarFormulario);
inputMensaje.addEventListener("blur", validarFormulario);

inputNombre.addEventListener("input", validarFormulario);
inputCorreo.addEventListener("input", validarFormulario);
inputMensaje.addEventListener("input", validarFormulario);

// Expresion regular para validar el ingreso de un correo
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (event) {
    event.preventDefault(); //evita el envio real del formulario

    limpiarErrores();
    const esValido = validarFormulario();

    if (!esValido) {
        estadoEnvio.textContent = "Corrige los errores antes de enviar el formulario.";
        estadoEnvio.style.color = "red";
        return;
    }

    //si es valido, entonces simulamos el envio con una promesa
    simularEnvio()
        .then((mensaje) => {
            estadoEnvio.textContent = mensaje;
            estadoEnvio.style.color = "green";
            form.reset(); // Limpiar el formulario después de un envío exitoso
        })
        .catch((error) => {
            estadoEnvio.textContent = error;
            estadoEnvio.style.color = "red";
        });
});

function limpiarErrores() {
    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorMensaje.textContent = "";
}

function validarFormulario() {
    let valido = true;

    if (inputNombre.value.trim() === "") {
        errorNombre.textContent = "El nombre es obligatorio para el envio";
        valido = false;
    } else {
        errorNombre.textContent = ""; // borra el error
    }

    if (inputCorreo.value.trim() === "") {
        errorCorreo.textContent = "El correo es obligatorio";
        valido = false;
    } else if (!regexCorreo.test(inputCorreo.value.trim())) {
        errorCorreo.textContent = "El formato del correo no es válido";
        valido = false;
    } else {
        errorCorreo.textContent = ""; // borra el error
    }

    if (inputMensaje.value.trim() === "") {
        errorMensaje.textContent = "El mensaje es obligatorio";
        valido = false;
    } else {
        errorMensaje.textContent = ""; // borra el error
    }
        
    return valido;
}

function simularEnvio() {
    return new Promise((resolve, reject) => {
        estadoEnvio.textContent = "Enviando datos... espere";
        estadoEnvio.style.color = "black";

        setTimeout(() => {
            const fallo = Math.random() < 0.3; // 30% de probabilidad de error

            if (fallo) {
                reject("Error al enviar los datos al servidor. Intenta nuevamente.");
            } else {
               resolve("formulario enviado correctamente");
            }
        }, 2000);
    });
}