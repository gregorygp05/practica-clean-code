(() => {

    interface Producto { 
        id: number;
        nombre: string;
    }

    // CLASE 1: Se encarga ÚNICAMENTE de la lógica del producto
    class ServicioProducto {
        obtenerProducto( id: number ) {
            console.log('Producto obtenido:', { id, nombre: 'Laptop Omen' });
        }
    
        guardarProducto( producto: Producto ) {
            console.log('Guardando producto en la base de datos', producto );
        }
    }
    
    // CLASE 2: Se encarga ÚNICAMENTE de enviar notificaciones o correos
    class Notificador {
        enviarCorreo( correoClientes: string[], tema: 'administradores' | 'clientes' ) {
            console.log('Enviando correo a los', tema);
        }
    }

    // Pruebas en consola
    const servicioProducto = new ServicioProducto();
    const notificador = new Notificador();

    servicioProducto.obtenerProducto(10);
    notificador.enviarCorreo(['gregory@correo.com'], 'clientes');

})();