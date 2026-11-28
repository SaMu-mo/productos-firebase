# Taller 9 · GameFinder — Aplicación NoSQL de Consulta con Firestore

Aplicación web de **solo consulta** hecha con React, TypeScript y Cloud Firestore para buscar videojuegos con varios criterios.

## 1. Sistema elegido

Catálogo de videojuegos de PlayStation 4 y PlayStation 5 (FIFA / EA Sports FC, GTA, Red Dead Redemption, God of War, Spider-Man, etc.). Los usuarios buscan juegos por género, plataforma, precio, año, modo multijugador y desarrolladora.

## 2. Patrones de acceso

| # | Patrón | Consulta en Firestore |
|---|--------|-----------------------|
| 1 | Juegos de un género, mejor calificados primero | `where("genero", "==", g)` + `orderBy("calificacion", "desc")` |
| 2 | Juegos de una plataforma dentro de un rango de precio | `where("plataforma", "==", p)` + `where("precio", ">=", min)` + `where("precio", "<=", max)` + `orderBy("precio")` |
| 3 | Juegos multijugador lanzados desde un año | `where("multijugador", "==", true)` + `where("anio", ">=", a)` + `orderBy("anio", "desc")` |
| 4 | Juegos de una desarrolladora (campo del objeto anidado) | `where("detalles.desarrolladora", "==", d)` + `orderBy("titulo")` |
| Extra | Catálogo completo de la A a la Z | `orderBy("titulo")` |

Flujo: Requisitos de negocio → Patrones de acceso → Modelo NoSQL → Consultas en Firestore.

## 3. Modelo NoSQL

Una sola colección `videojuegos`, con IDs personalizados (`VJ001` … `VJ040`), campos escalares y un objeto anidado `detalles` (Map).

```
videojuegos (colección)
└── VJ018 (documento)
    ├── titulo: "Red Dead Redemption 2"
    ├── genero: "Aventura"
    ├── plataforma: "PlayStation 4"
    ├── precio: 59.99
    ├── calificacion: 9.7
    ├── multijugador: true
    ├── anio: 2018
    └── detalles: {
          desarrolladora: "Rockstar Games",
          clasificacion: "M",
          duracionHoras: 60
        }
```

No se usan subcolecciones porque ningún patrón las necesita.

## 4. Carga de datos

`scripts/seed.ts` carga 40 videojuegos (datos generados con ayuda de IA) usando `setDoc`, `doc` y `collection`. Se ejecuta una sola vez y no forma parte de la app web.

## 5. Reglas de la app web

- Solo usa `getDocs`, `query`, `where`, `orderBy`, `limit` y `startAfter`.
- No escribe ni modifica datos y no usa `onSnapshot`.
- Todo el filtrado lo hace Firestore. No se descarga la colección completa ni se filtra con `Array.prototype.filter()`.
- Paginación real con cursores: 10 resultados por página con botones **Anterior** y **Siguiente**.

## 6. Índices compuestos

Los patrones 1 a 4 piden índices compuestos. Se crean desde el enlace del error `The query requires an index` que muestra la app (y la consola del navegador), y se espera a que pasen a **Habilitado**.

## 7. Cómo ejecutar

Desde la raíz del proyecto (usa el mismo `.env` de Firebase):

```bash
npm run taller9:seed
npm run taller9:dev
```
