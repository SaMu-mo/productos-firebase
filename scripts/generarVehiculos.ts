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
  { marca: "Ford", modelo: "Corolla", precio: 24500, stock: 8, anio: 2025, tipo: "Deportivo" },
  { marca: "Toyota", modelo: "RAV4", precio: 36900, stock: 5, anio: 2024, tipo: "Deportivo" },
  { marca: "Chevrolet", modelo: "Hilux", precio: 42800, stock: 3, anio: 2023, tipo: "Deportivo" },
  { marca: "Toyota", modelo: "Yaris", precio: 17900, stock: 12, anio: 2022, tipo: "Deportivo" },
  { marca: "Chevrolet", modelo: "Onix", precio: 16500, stock: 0, anio: 2021, tipo: "Sedan" },
 
];

async function generarVehiculos() {
  const coleccion = collection(db, "vehiculos");
  const existentes = await getDocs(coleccion);

  //if (!existentes.empty) {
   // console.log(`La colección vehiculos ya tiene ${existentes.size} documentos. No se agregó nada.`);
    //return;
  //}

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
