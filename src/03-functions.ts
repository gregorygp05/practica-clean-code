(() => {
    // EJERCICIO 3: Funciones limpias con una sola responsabilidad

    interface Pelicula {
        titulo:      string;
        descripcion: string;
        calificacion: number;
        actores:     string[];
    }

    // Función 1: Obtener información de una película por su ID
    // Bien: Hace una sola cosa y el nombre describe la acción
    function obtenerPeliculaPorId( idId: string ) {
        console.log({ idId });
    }

    // Función 2: Obtener información de los actores de una película usando el ID
    // Bien: Se separó de la función de la película para mantener la responsabilidad única
    function obtenerActoresPorPeliculaId( peliculaId: string ) {
        console.log({ peliculaId });
    }

    // Función 3: Obtener el historial de un actor por su ID (UUID)
    function obtenerHistorialBioActorPorId( actorId: string ) {
        console.log({ actorId });
    }
    
    // Función 4: Crear una película
    // Clean Code: Cuando una función necesita más de 3 parámetros, es mejor pasar un único OBJETO.
    function crearPelicula({ titulo, descripcion, calificacion, actores }: Pelicula ) {
        console.log('Creando película:', { titulo, descripcion, calificacion, actores });
    }

    // Función 5: Crear un nuevo actor
    function crearActor( nombreCompleto: string, fechaNacimiento: Date ): boolean {
        
        // Cláusula de Guarda (Retorno temprano): Si el nombre es un string vacío, salimos de inmediato
        if ( nombreCompleto === '' ) return false;

        console.log('Crear actor con éxito');
        return true;
    }

    // Pruebas para ejecutar en la consola
    crearPelicula({
        titulo: 'Inception',
        descripcion: 'Ciencia ficción sobre sueños dentro de sueños',
        calificacion: 8.8,
        actores: ['Leonardo DiCaprio', 'Cillian Murphy']
    });

    crearActor('Gael García', new Date('1978-11-30'));

})();