(() => {
    // EJERCICIO 1: Nombres de variables descriptivos y legibles

    // Malo: const fds = new Date();
    const fechaActual = new Date();
    
    // Malo: const dss = 12;
    const diasTranscurridos: number = 12;
    
    // Malo: const f = 33;
    const numeroDeArchivos: number = 33;
    
    // Malo: const nombre = 'Gregory';
    const primerNombre = 'Gregory';
    
    // Malo: const apellido = 'Perez';
    const primerApellido = 'Perez';

    // Malo: const ddmmyyyy = new Date('1990-10-10');
    const fechaNacimiento = new Date('1990-10-10');
    
    // Malo: const cam = 12;
    const cantidadMaximaArchivos = 12;

    console.log({ fechaActual, diasTranscurridos, numeroDeArchivos, primerNombre, fechaNacimiento });
})();