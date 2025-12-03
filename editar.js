import fs from 'fs';

export function editarVideojuego(id, nuevosDatos) {
    if (!fs.existsSync('Data/Data.json')) {
        console.log('❌ No hay videojuegos registrados');
        return;
    }

    const contenido = fs.readFileSync('Data/Data.json', 'utf8');
    const videojuegos = JSON.parse(contenido);
    const index = videojuegos.items.findIndex(v => v.id === id);

    if (index === -1) {
        console.log(`❌ Videojuego con ID ${id} no encontrado`);
        return;
    }

    // Actualizar datos
    videojuegos.items[index] = {
        ...videojuegos.items[index],
        ...nuevosDatos,
        id: id, // Mantener el ID original
        updatedAt: new Date().toISOString()
    };

    // Guardar cambios
    fs.writeFileSync('Data/Data.json', JSON.stringify(videojuegos, null, 2));
    console.log('✅ Videojuego actualizado:', videojuegos.items[index]);
}