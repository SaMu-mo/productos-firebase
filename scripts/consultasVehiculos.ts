import {
  collection,
  getDocs,
  orderBy,
  query,
  terminate,
  where,
  type Query,
} from "firebase/firestore";
import { db } from "./firebaseNode";

const vehiculos = collection(db, "vehiculos");

const consultas: { titulo: string; consulta: Query }[] = [
  {
    titulo: "Consulta 1: Vehículos disponibles ordenados de menor a mayor precio",
    consulta: query(vehiculos, where("stock", ">", 0), orderBy("precio", "asc")),
  },
  {
    titulo: "Consulta 2: SUV disponibles ordenados por precio",
    consulta: query(
      vehiculos,
      where("tipo", "==", "SUV"),
      where("stock", ">", 0),
      orderBy("precio", "asc")
    ),
  },
  {
    titulo: "Consulta 3: Vehículos disponibles entre $20.000 y $40.000",
    consulta: query(
      vehiculos,
      where("precio", ">=", 20000),
      where("precio", "<=", 40000),
      where("stock", ">", 0),
      orderBy("precio", "asc")
    ),
  },
  {
    titulo: "Consulta 4 (Reto): Sedan disponibles del 2023 en adelante, más nuevos primero",
    consulta: query(
      vehiculos,
      where("tipo", "==", "Sedan"),
      where("anio", ">=", 2023),
      where("stock", ">", 0),
      orderBy("anio", "desc")
    ),
  },
  {
    titulo: "Consulta 5",
    consulta: query(
      vehiculos,
      where("tipo", "==", "Deportivo"),
      where("stock", ">", 0),
      orderBy("precio", "asc")
    ),
  },
  {
    titulo: "Consulta 6",
    consulta: query(
      vehiculos,
      where("tipo", "==", "Deportivo"),
      where("precio", ">=", 25000),
      where("precio","<=",45000),
      orderBy("precio", "asc")
    ),
  },
  {
    titulo: "Consulta 7",
    consulta: query(
      vehiculos,
      where("tipo", "==", "Pickup"),
      where("anio", ">=", 2024),
      where("stock",">",0),
      orderBy("anio", "asc")
    ),
  },
];

async function ejecutarConsultas() {
  for (const { titulo, consulta } of consultas) {
    console.log(`\n${titulo}`);
    try {
      const snapshot = await getDocs(consulta);
      console.table(
        snapshot.docs.map((doc) => {
          const { marca, modelo, tipo, anio, precio, stock } = doc.data();
          return { marca, modelo, tipo, anio, precio, stock };
        })
      );
      console.log(`Resultados: ${snapshot.size}`);
    } catch (error) {
      console.error(`Error: ${(error as Error).message}`);
    }
  }
}

ejecutarConsultas().finally(() => terminate(db));
