import fs from 'fs';

export function leerVideojuegos() {
    if (!fs.existsSync('Data/Data.json')) {
        console.log('❌ No hay videojuegos registrados');
        return;
    }

    const contenido = fs.readFileSync('Data/Data.json', 'utf8');
    const videojuegos = JSON.parse(contenido);

    console.log('\n📚 Lista de videojuegos:');
    console.log('========================');
    
    if (videojuegos.items.length === 0) {
        console.log('No hay videojuegos');
    } else {
        videojuegos.items.forEach(v => {
            console.log(`\nID: ${v.id}`);
            console.log(`Nombre: ${v.nombre}`);
            console.log(`Género: ${v.genero}`);
            console.log(`Año: ${v.anio}`);
            console.log(`Precio: $${v.precio}`);
            console.log('---');
        });
    }
}

export function leerVideojuegoPorId(id) {
    if (!fs.existsSync('Data/Data.json')) {
        console.log('❌ No hay videojuegos registrados');
        return;
    }

    const contenido = fs.readFileSync('Data/Data.json', 'utf8');
    const videojuegos = JSON.parse(contenido);
    const videojuego = videojuegos.items.find(v => v.id === id);

    if (videojuego) {
        console.log('\n🎮 Videojuego encontrado:');
        console.log('========================');
        console.log(`ID: ${videojuego.id}`);
        console.log(`Nombre: ${videojuego.nombre}`);
        console.log(`Género: ${videojuego.genero}`);
        console.log(`Año: ${videojuego.anio}`);
        console.log(`Precio: $${videojuego.precio}`);
    } else {
        console.log(`❌ Videojuego con ID ${id} no encontrado`);
    }
}