

function mostrarRegister() {
  document.getElementById("formulario_login").style.display = "none"
  document.getElementById("formulario_register").style.display = "block"
}

function mostrarLogin() {
  document.getElementById("formulario_register").style.display = "none"
  document.getElementById("formulario_login").style.display = "block"
}


const formulario = document.getElementById("formulario_login");
const mensajeLogin = document.getElementById("mensaje_login")
formulario.addEventListener('submit', (e) => {
    e.preventDefault()

    const datos = {
      email: formulario['email_login'].value,
      password: formulario['password_login'].value,
    }

    /*if (email=="admin@admin.com" && password=="admin123") {
      window.location.href="frontend/new_page.html"
    }*/
    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then(async response => response.json())
    .then(data => {

      mensajeLogin.textContent = data.message

      if (data.message == "login done") {
        mensajeLogin.style.color = "green"
        
        if (data.token) {
        localStorage.setItem("token", data.token)
        console.log("token guardado", data.token)
        }
        window.location.href="new_page.html"
      } else {
        mensajeLogin.style.color = 'red'
      }
    })      
    .catch(Error => {
      mensajeLogin.textContent = "error"
      mensajeLogin.style.color = "red"
      console.log('error: al enviar los datos: ', Error)
    }); 
});

//register
const formulario_registers = document.getElementById("formulario_register");
const mensajeRegister = document.getElementById("mensaje_register")
formulario_registers.addEventListener('submit', (e) => {
    e.preventDefault()

    const datos = {
      name: formulario_registers['name_register'].value,
      email: formulario_registers['email_register'].value,
      password: formulario_registers['password_register'].value,
    }

    fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => {
      mensajeRegister.textContent = data.message;
      mensajeRegister.style.color = data.message.includes("successful") ? "green" : "red";
      
      console.log('respuesta del backend: ', data);
    })      
    .catch(Error => {
      mensajeRegister.textContent = ("error..", Error)
      mensajeRegister.style.color = "red"
      console.log('error: al enviar los datos: ', Error)
    }); 
});

//enviar token al backend
const token = localStorage.getItem("token")//leer el token

if (token) {
  fetch("http://localhost:3000/perfil", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  .then(res => res.json())
  .then(data => {
    console.log(data)
  }).catch(err => {
    console.log("error al obtener el perfinl:", err)
  })
}








































/*<form id="miFormulario">
  <input type="text" name="nombre" placeholder="Nombre">
  <input type="number" name="edad" placeholder="Edad">
  <button type="submit">Enviar</button>
</form>

2️⃣ Capturar los datos con JavaScript

const formulario = document.getElementById('miFormulario');

formulario.addEventListener('submit', function(event) {
  event.preventDefault(); // Evita que la página se recargue

  // Crear un objeto con los datos del formulario
  const datos = {
    nombre: formulario.nombre.value,
    edad: formulario.edad.value
  };

  // Mandar los datos al backend
  fetch('https://miapi.com/datos', {
    method: 'POST', // POST para enviar datos
    headers: {
      'Content-Type': 'application/json' // Indicamos que mandamos JSON
    },
    body: JSON.stringify(datos) // Convertimos el objeto a JSON
  })
  .then(response => response.json())
  .then(data => {
    console.log('Respuesta del backend:', data);
  })
  .catch(error => {
    console.error('Error al enviar datos:', error);
  });
});*/ 