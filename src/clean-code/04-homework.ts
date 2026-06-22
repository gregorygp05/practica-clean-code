(() => {

    // REGLA: Usar objetos o mapas en lugar de ifs repetitivos para buscar valores
    type FrutaColor = 'red' | 'purple' | 'yellow';

    function obtenerFrutasPorColor( color: FrutaColor ): string[] {
        const frutasPorColor = {
            red:    ['manzana', 'fresa'],
            purple: ['mora', 'uva'],
            yellow: ['plátano', 'piña'],
        };

        // Si el color no existe en nuestro objeto, lanzamos un error claro
        if ( !Object.keys(frutasPorColor).includes(color) ) {
            throw Error(`El color de fruta solo puede ser: ${ Object.keys(frutasPorColor).join(', ') }`);
        }

        return frutasPorColor[color];
    }

    // REGLA: Cláusulas de guarda para evitar condiciones anidadas
    function esFrutaRoja( nombreFruta: string ): boolean {
        const frutasRojas = ['manzana', 'cereza', 'ciruela'];
        return frutasRojas.includes(nombreFruta);
    }

    // Pruebas en la consola
    console.log({ esManzanaRoja: esFrutaRoja('manzana') });
    console.log({ frutasAmarillas: obtenerFrutasPorColor('yellow') });

})();