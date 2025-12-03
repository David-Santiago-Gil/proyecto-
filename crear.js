import fs from 'fs';

export function crearVideojuego(datos) {
    // Leer datos actuales
    let videojuegos = { items: [] };
    
    if (fs.existsSync('Data/Data.json')) {
        const contenido = fs.readFileSync('Data/Data.json', 'utf8');
        videojuegos = JSON.parse(contenido);
    }

    // Generar nuevo ID
    const nuevoId = videojuegos.items.length > 0 
        ? Math.max(...videojuegos.items.map(v => v.id)) + 1 
        : 1;

    // Crear nuevo videojuego
    const nuevoVideojuego = {
        id: nuevoId,
        nombre: datos.nombre || 'Sin nombre',
        genero: datos.genero || 'Sin género',
        anio: datos.anio || new Date().getFullYear(),
        precio: datos.precio || 0,
        createdAt: new Date().toISOString()
    };

    videojuegos.items.push(nuevoVideojuego);

    // Guardar en archivo
    if (!fs.existsSync('Data')) {
        fs.mkdirSync('Data');
    }

    fs.writeFileSync('Data/Data.json', JSON.stringify(videojuegos, null, 2));
    console.log('✅ Videojuego creado:', nuevoVideojuego);
}