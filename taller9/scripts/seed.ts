import { initializeApp } from "firebase/app";
import { collection, doc, getFirestore, setDoc, terminate } from "firebase/firestore";

const app = initializeApp({
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
});

const db = getFirestore(app);

interface Detalles {
  desarrolladora: string;
  clasificacion: string;
  duracionHoras: number;
}

interface Videojuego {
  titulo: string;
  genero: string;
  plataforma: string;
  precio: number;
  calificacion: number;
  multijugador: boolean;
  anio: number;
  detalles: Detalles;
}

const PS4 = "PlayStation 4";
const PS5 = "PlayStation 5";

const juego = (
  titulo: string,
  genero: string,
  plataforma: string,
  precio: number,
  calificacion: number,
  multijugador: boolean,
  anio: number,
  desarrolladora: string,
  clasificacion: string,
  duracionHoras: number
): Videojuego => ({
  titulo,
  genero,
  plataforma,
  precio,
  calificacion,
  multijugador,
  anio,
  detalles: { desarrolladora, clasificacion, duracionHoras },
});

const videojuegos: Videojuego[] = [
  juego("FIFA 23", "Deportes", PS5, 29.99, 7.6, true, 2022, "EA Sports", "E", 50),
  juego("FIFA 22", "Deportes", PS4, 19.99, 7.3, true, 2021, "EA Sports", "E", 50),
  juego("EA Sports FC 24", "Deportes", PS5, 39.99, 7.5, true, 2023, "EA Sports", "E", 50),
  juego("EA Sports FC 25", "Deportes", PS5, 69.99, 7.4, true, 2024, "EA Sports", "E", 50),
  juego("eFootball PES 2021", "Deportes", PS4, 19.99, 7.8, true, 2020, "Konami", "E", 40),
  juego("eFootball 2024", "Deportes", PS5, 0, 6.5, true, 2023, "Konami", "E", 40),
  juego("NBA 2K24", "Deportes", PS5, 39.99, 7.0, true, 2023, "Visual Concepts", "E", 40),
  juego("NBA 2K25", "Deportes", PS4, 59.99, 7.8, true, 2024, "Visual Concepts", "E", 40),
  juego("Madden NFL 24", "Deportes", PS5, 39.99, 6.8, true, 2023, "EA Sports", "E", 40),
  juego("EA Sports UFC 5", "Deportes", PS5, 49.99, 7.2, true, 2023, "EA Sports", "T", 25),
  juego("Grand Theft Auto V", "Acción", PS5, 39.99, 9.6, true, 2022, "Rockstar Games", "M", 40),
  juego("Grand Theft Auto V", "Acción", PS4, 29.99, 9.7, true, 2014, "Rockstar Games", "M", 40),
  juego("God of War", "Acción", PS4, 19.99, 9.4, false, 2018, "Santa Monica Studio", "M", 25),
  juego("God of War Ragnarök", "Acción", PS5, 69.99, 9.4, false, 2022, "Santa Monica Studio", "M", 30),
  juego("Marvel's Spider-Man", "Acción", PS4, 19.99, 8.7, false, 2018, "Insomniac Games", "T", 20),
  juego("Marvel's Spider-Man: Miles Morales", "Acción", PS5, 49.99, 8.5, false, 2020, "Insomniac Games", "T", 10),
  juego("Marvel's Spider-Man 2", "Acción", PS5, 69.99, 9.0, false, 2023, "Insomniac Games", "T", 20),
  juego("Red Dead Redemption 2", "Aventura", PS4, 59.99, 9.7, true, 2018, "Rockstar Games", "M", 60),
  juego("Red Dead Redemption", "Aventura", PS4, 49.99, 9.5, false, 2023, "Rockstar Games", "M", 30),
  juego("The Last of Us Part II", "Aventura", PS4, 39.99, 9.3, false, 2020, "Naughty Dog", "M", 25),
  juego("The Last of Us Part I", "Aventura", PS5, 69.99, 8.9, false, 2022, "Naughty Dog", "M", 15),
  juego("Uncharted 4: El desenlace del ladrón", "Aventura", PS4, 19.99, 9.3, true, 2016, "Naughty Dog", "T", 15),
  juego("Ghost of Tsushima", "Aventura", PS4, 39.99, 8.8, true, 2020, "Sucker Punch", "M", 30),
  juego("Horizon Forbidden West", "Aventura", PS5, 49.99, 8.8, false, 2022, "Guerrilla Games", "T", 30),
  juego("Days Gone", "Aventura", PS4, 19.99, 7.7, false, 2019, "Bend Studio", "M", 35),
  juego("Call of Duty: Modern Warfare III", "Shooter", PS5, 69.99, 7.0, true, 2023, "Sledgehammer Games", "M", 10),
  juego("Call of Duty: Black Ops 6", "Shooter", PS5, 69.99, 8.3, true, 2024, "Treyarch", "M", 10),
  juego("Battlefield 2042", "Shooter", PS5, 29.99, 6.8, true, 2021, "DICE", "M", 20),
  juego("Fortnite", "Shooter", PS5, 0, 8.1, true, 2017, "Epic Games", "T", 20),
  juego("Apex Legends", "Shooter", PS4, 0, 8.8, true, 2019, "Respawn Entertainment", "T", 20),
  juego("Gran Turismo 7", "Carreras", PS5, 69.99, 8.7, true, 2022, "Polyphony Digital", "E", 45),
  juego("Need for Speed Unbound", "Carreras", PS5, 69.99, 7.7, true, 2022, "Criterion Games", "T", 25),
  juego("Crash Team Racing Nitro-Fueled", "Carreras", PS4, 39.99, 8.3, true, 2019, "Beenox", "E", 15),
  juego("Elden Ring", "RPG", PS5, 59.99, 9.6, true, 2022, "FromSoftware", "M", 80),
  juego("Final Fantasy VII Rebirth", "RPG", PS5, 69.99, 9.2, false, 2024, "Square Enix", "T", 70),
  juego("Hogwarts Legacy", "RPG", PS5, 59.99, 8.4, false, 2023, "Avalanche Software", "T", 35),
  juego("Cyberpunk 2077", "RPG", PS5, 49.99, 8.6, false, 2020, "CD Projekt Red", "M", 60),
  juego("The Witcher 3: Wild Hunt", "RPG", PS4, 29.99, 9.5, false, 2015, "CD Projekt Red", "M", 100),
  juego("Mortal Kombat 1", "Pelea", PS5, 69.99, 8.4, true, 2023, "NetherRealm Studios", "M", 15),
  juego("Tekken 8", "Pelea", PS5, 69.99, 9.0, true, 2024, "Bandai Namco", "T", 20),
];

async function seed() {
  const coleccion = collection(db, "videojuegos");

  for (let i = 0; i < videojuegos.length; i++) {
    const id = `VJ${String(i + 1).padStart(3, "0")}`;
    await setDoc(doc(coleccion, id), videojuegos[i]);
    console.log(`${id} -> ${videojuegos[i].titulo}`);
  }

  console.log(`\nSe cargaron ${videojuegos.length} videojuegos en la colección videojuegos.`);
}

seed()
  .catch((error) => {
    console.error("Error al cargar los datos:", error);
    process.exitCode = 1;
  })
  .finally(() => terminate(db));
