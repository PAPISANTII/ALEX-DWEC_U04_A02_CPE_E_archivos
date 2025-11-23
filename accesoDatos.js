// Librería de acceso a datos

// Acceso a las funciones de lectura/escritura de ficheros en NodeJS en forma de promesas
// Las funciones a utilizar son:
// fs.readFile(RUTA_FICHERO) - Para leer el contenido de un fichero. Devuelve una promesa.
// fs.writeFile(RUTA_FICHERO, DATOS_EN_FORMATO_TEXTO) - Para escribir el contenido de un fichero. Devuelve una promesa.
import { promises as fs } from 'fs';

// Ruta del fichero de almacenamiento de datos
let ficheroDatos = "./datos.json";

// Para actualizar el fichero de datos en los tests
function cambiarFicheroDatos(nombre) {
    ficheroDatos = nombre;
}

// Debe devolver una promesa que cuando se resuelva devuelva el array de gastos del usuario
function obtenerGastosUsuario(usuario) {

    // TODO
    return fs.readFile(ficheroDatos)
        .then((datosJson) => {
            const datos = JSON.parse(datosJson);
            const gastosUsuarios = datos[usuario];

            if (gastosUsuarios) {
                return gastosUsuarios;
            } else {
                return [];
            }
        });


}

// Debe devolver una promesa. Cuando se resuelva se debe haber añadido un nuevo gasto al usuario
// y actualizado el fichero de datos
function anyadirGastoUsuario(usuario, gasto) {

    // TODO
    return fs.readFile(ficheroDatos)
        .then((datosJson) => {
            const datos = JSON.parse(datosJson);

            if (!datos[usuario]) {
                datos[usuario] = [];
            }

            datos[usuario].push(gasto);

            const datosTexto = JSON.stringify(datos);
            return fs.writeFile(ficheroDatos, datosTexto);
        });

}

// Debe devolver una promesa. Cuando se resuelva se debe haber modificado el gasto del usuario
// y actualizado el fichero de datos
function actualizarGastoUsuario(usuario, gastoId, nuevosDatos) {

    // TODO
    return fs.readFile(ficheroDatos)
        .then((datosJson) => {
            const datos = JSON.parse(datosJson);

            if (!datos[usuario]) {
                throw new Error("Usuario no encontrado");
            }

            const gastosUsuario = datos[usuario];
            const indice = gastosUsuario.findIndex((g) => g.id === gastoId);
            if (indice === -1) {
                throw new Error("Gasto no existe");
            }
            gastosUsuario[indice] = nuevosDatos;

            const datosTexto = JSON.stringify(datos);
            return fs.writeFile(ficheroDatos, datosTexto);
        });

}

// Debe devolver una promesa. Cuando se resuelva se debe haber eliminado el gasto del usuario
// y actualizado el fichero de datos
function borrarGastoUsuario(usuario, gastoId) {

    // TODO
    return fs.readFile(ficheroDatos)
        .then((datosJson) => {
            const datos = JSON.parse(datosJson);

            if (!datos[usuario]) {
                throw new Error("Usuario no encontrado");
            }

            const gastosUsuario = datos[usuario]; 
            const gastosFiltrados = gastosUsuario.filter((g) => g.id !== gastoId); 
            datos[usuario] = gastosFiltrados; 
            const datosTexto = JSON.stringify(datos);

            return fs.writeFile(ficheroDatos, datosTexto);
        });
}

// Exportación de funciones
// Normalmente en NodeJS se utiliza el sistema CommonJS,
// pero se ha configurado el proyecto para que utilice módulos indicando
// 'type = module' en el archivo 'package.json'
export {
    obtenerGastosUsuario,
    anyadirGastoUsuario,
    actualizarGastoUsuario,
    borrarGastoUsuario,
    // Para poder utilizar uno distinto en los tests y no interferir con los datos reales
    cambiarFicheroDatos
}
