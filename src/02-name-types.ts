(() => {
    // EJERCICIO 2: Nombres según el tipo de datos (Clean Code)

    // Arreglo de temperaturas de la computadora
    // Malo: const list = [ 33.6, 12.34, 45.2 ];
    const temperaturasCelsius = [ 33.6, 12.34, 45.2 ];

    // Dirección IP del servidor de la universidad
    // Malo: const ip = '127.0.0.1';
    const ipServidorLocal = '127.0.0.1';

    // Lista de usuarios (Debe indicar que es una colección o plural)
    // Malo: const user = [{id: 1, name: 'Gregory'}, {id: 2, name: 'Julian'}];
    const usuariosRegistrados = [
        { id: 1, nombreCompleto: 'Gregory' }, 
        { id: 2, nombreCompleto: 'Julian' }
    ];

    // Lista de correos electrónicos de los usuarios
    // Malo: const emails = usuariosRegistrados.map( u => u.e );
    const correosElectronicosUsuarios = usuariosRegistrados.map( usuario => usuario.nombreCompleto + '@universidad.edu.pe' );

    // Variables Booleanas (¡Siempre usar verbos de estado: es, tiene, puede, esta!)
    // Malo: const isOpen = true; const write = false; const empty = true;
    const estaAbierto = true;
    const puedeEscribir = false;
    const estaVacio = true;
    const tieneContrasenaValida = true;

    console.log({ temperaturasCelsius, ipServidorLocal, usuariosRegistrados, correosElectronicosUsuarios, estaAbierto, puedeEscribir });

})();