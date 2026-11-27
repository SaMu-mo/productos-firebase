import { addDoc, collection, getDocs, terminate } from "firebase/firestore";
import { db } from "./firebaseNode";

interface Vehiculo {
  marca: string;
  modelo: string;
  precio: number;
  stock: number;
  anio: number;
  tipo: string;
}

const vehiculos: Vehiculo[] = [
  { marca: "Toyota", modelo: "Corolla", precio: 24500, stock: 8, anio: 2025, tipo: "Sedan" },
  { marca: "Toyota", modelo: "RAV4", precio: 36900, stock: 5, anio: 2024, tipo: "SUV" },
  { marca: "Toyota", modelo: "Hilux", precio: 42800, stock: 3, anio: 2023, tipo: "Pickup" },
  { marca: "Toyota", modelo: "Yaris", precio: 17900, stock: 12, anio: 2022, tipo: "Hatchback" },
  { marca: "Chevrolet", modelo: "Onix", precio: 16500, stock: 0, anio: 2021, tipo: "Sedan" },
  { marca: "Chevrolet", modelo: "Tracker", precio: 27400, stock: 7, anio: 2025, tipo: "SUV" },
  { marca: "Chevrolet", modelo: "D-Max", precio: 38900, stock: 4, anio: 2024, tipo: "Pickup" },
  { marca: "Chevrolet", modelo: "Spark", precio: 15200, stock: 9, anio: 2020, tipo: "Hatchback" },
  { marca: "Kia", modelo: "Sportage", precio: 33500, stock: 0, anio: 2026, tipo: "SUV" },
  { marca: "Kia", modelo: "Rio", precio: 18700, stock: 14, anio: 2023, tipo: "Sedan" },
  { marca: "Kia", modelo: "Picanto", precio: 15800, stock: 20, anio: 2024, tipo: "Hatchback" },
  { marca: "Kia", modelo: "Sorento", precio: 48900, stock: 2, anio: 2025, tipo: "SUV" },
  { marca: "Hyundai", modelo: "Elantra", precio: 26300, stock: 6, anio: 2026, tipo: "Sedan" },
  { marca: "Hyundai", modelo: "Tucson", precio: 34200, stock: 10, anio: 2023, tipo: "SUV" },
  { marca: "Hyundai", modelo: "Accent", precio: 19400, stock: 0, anio: 2022, tipo: "Sedan" },
  { marca: "Hyundai", modelo: "Creta", precio: 25900, stock: 11, anio: 2021, tipo: "SUV" },
  { marca: "Nissan", modelo: "Sentra", precio: 23800, stock: 5, anio: 2024, tipo: "Sedan" },
  { marca: "Nissan", modelo: "Frontier", precio: 45600, stock: 0, anio: 2026, tipo: "Pickup" },
  { marca: "Nissan", modelo: "Kicks", precio: 22100, stock: 13, anio: 2020, tipo: "SUV" },
  { marca: "Mazda", modelo: "Mazda 3", precio: 28700, stock: 4, anio: 2025, tipo: "Hatchback" },
  { marca: "Mazda", modelo: "CX-5", precio: 39500, stock: 3, anio: 2023, tipo: "SUV" },
  { marca: "Ford", modelo: "Ranger", precio: 52300, stock: 6, anio: 2024, tipo: "Pickup" },
  { marca: "Ford", modelo: "Mustang", precio: 59800, stock: 1, anio: 2026, tipo: "Sedan" },
  { marca: "Volkswagen", modelo: "Golf", precio: 29900, stock: 0, anio: 2021, tipo: "Hatchback" },
];

async function generarVehiculos() {
  const coleccion = collection(db, "vehiculos");
  const existentes = await getDocs(coleccion);

  if (!existentes.empty) {
    console.log(`La colección vehiculos ya tiene ${existentes.size} documentos. No se agregó nada.`);
    return;
  }

  for (const vehiculo of vehiculos) {
    const docRef = await addDoc(coleccion, vehiculo);
    console.log(`Agregado: ${vehiculo.marca} ${vehiculo.modelo} (${docRef.id})`);
  }

  console.log(`\nSe agregaron ${vehiculos.length} vehículos a la colección vehiculos.`);
}

generarVehiculos()
  .catch((error) => {
    console.error("Error al generar vehículos:", error);
    process.exitCode = 1;
  })
  .finally(() => terminate(db));
