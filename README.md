node server.js

Crear videojuego:
curl -X POST http://localhost:3000/crear \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Elden Ring","genero":"RPG","anio":2022,"precio":59.99}'
  
  leer todo
  curl http://localhost:3000/leer

  Leer uno específico:
  curl http://localhost:3000/leer/1

  Editar:
  curl -X POST http://localhost:3000/editar/1 \
  -H "Content-Type: application/json" \
  -d '{"precio":39.99}'

  Borrar:
  curl http://localhost:3000/borrar/2

  

