import { addDoc, collection, getCountFromServer, terminate } from "firebase/firestore";
import { db } from "./firebaseNode";

interface Vehiculo {
  marca: string;
  modelo: string;
  precio: number;
  stock: number;
  anio: number;
  tipo: string;
}

const TOTAL_REQUERIDO = 40;

const extras: Vehiculo[] = [
  { marca: "Honda", modelo: "Civic", precio: 31200, stock: 7, anio: 2025, tipo: "Sedan" },
  { marca: "Honda", modelo: "CR-V", precio: 41500, stock: 4, anio: 2024, tipo: "SUV" },
  { marca: "Honda", modelo: "Fit", precio: 18900, stock: 10, anio: 2021, tipo: "Hatchback" },
  { marca: "Suzuki", modelo: "Swift", precio: 16900, stock: 15, anio: 2024, tipo: "Hatchback" },
  { marca: "Suzuki", modelo: "Vitara", precio: 27800, stock: 6, anio: 2023, tipo: "SUV" },
  { marca: "Renault", modelo: "Duster", precio: 23400, stock: 9, anio: 2022, tipo: "SUV" },
  { marca: "Renault", modelo: "Logan", precio: 15600, stock: 0, anio: 2020, tipo: "Sedan" },
  { marca: "Renault", modelo: "Oroch", precio: 29700, stock: 5, anio: 2025, tipo: "Pickup" },
  { marca: "Mitsubishi", modelo: "L200", precio: 44900, stock: 3, anio: 2026, tipo: "Pickup" },
  { marca: "Mitsubishi", modelo: "Outlander", precio: 46300, stock: 2, anio: 2025, tipo: "SUV" },
  { marca: "Peugeot", modelo: "208", precio: 21500, stock: 8, anio: 2024, tipo: "Hatchback" },
  { marca: "Peugeot", modelo: "3008", precio: 43800, stock: 0, anio: 2023, tipo: "SUV" },
  { marca: "Volkswagen", modelo: "Jetta", precio: 32600, stock: 6, anio: 2026, tipo: "Sedan" },
  { marca: "Volkswagen", modelo: "Amarok", precio: 57900, stock: 2, anio: 2025, tipo: "Pickup" },
  { marca: "Jeep", modelo: "Compass", precio: 45200, stock: 4, anio: 2024, tipo: "SUV" },
  { marca: "Jeep", modelo: "Gladiator", precio: 59500, stock: 1, anio: 2026, tipo: "Pickup" },
  { marca: "Chery", modelo: "Tiggo 4", precio: 21900, stock: 12, anio: 2025, tipo: "SUV" },
  { marca: "Great Wall", modelo: "Poer", precio: 36800, stock: 7, anio: 2024, tipo: "Pickup" },
  { marca: "BYD", modelo: "Dolphin", precio: 28900, stock: 9, anio: 2026, tipo: "Hatchback" },
  { marca: "Subaru", modelo: "Impreza", precio: 30400, stock: 0, anio: 2022, tipo: "Sedan" },
];

async function completarVehiculos() {
  const coleccion = collection(db, "vehiculos");
  const conteo = await getCountFromServer(coleccion);
  const actuales = conteo.data().count;
  const faltan = TOTAL_REQUERIDO - actuales;

  console.log(`La colección vehiculos tiene ${actuales} documentos.`);

  if (faltan <= 0) {
    console.log("Ya hay suficientes documentos. No se agregó nada.");
    return;
  }

  for (let i = 0; i < faltan && i < extras.length; i++) {
    const vehiculo = extras[i];
    const docRef = await addDoc(coleccion, vehiculo);
    console.log(`Agregado: ${vehiculo.marca} ${vehiculo.modelo} (${docRef.id})`);
  }

  const final = await getCountFromServer(coleccion);
  console.log(`\nTotal en la colección vehiculos: ${final.data().count}`);
}

completarVehiculos()
  .catch((error) => {
    console.error("Error al completar vehículos:", error);
    process.exitCode = 1;
  })
  .finally(() => terminate(db));
