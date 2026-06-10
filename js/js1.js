document.getElementById('formulario-danzas').addEventListener('submit', function(event) {
            event.preventDefault();
            
            var nombre = document.getElementById('campo-nombre').value;
            var respuesta = document.getElementById('campo-confirmar').value;

            if (respuesta === 'si') {
                alert('¡Datos correctos! Ahora te muestro las danzas.');
                document.getElementById('mensaje-bienvenida').innerText = 'Bienvenido ' + nombre;
                document.getElementById('zona-formulario').style.display = 'none';
                document.getElementById('zona-resultado').style.display = 'block';
            } else {
                alert('Selecciona que "Sí" si quieres ver la lista.');
            }
        });