import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  type DocumentData,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "../firebase";

export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  precio: number;
  stock: number;
  anio: number;
  tipo: string;
}

export type Cursor = QueryDocumentSnapshot<DocumentData> | null;

export const TAMANO_PAGINA = 10;

export async function obtenerPaginaVehiculos(cursor: Cursor) {
  const vehiculosRef = collection(db, "vehiculos");

  const consulta = cursor
    ? query(vehiculosRef, orderBy("precio"), startAfter(cursor), limit(TAMANO_PAGINA))
    : query(vehiculosRef, orderBy("precio"), limit(TAMANO_PAGINA));

  const snapshot = await getDocs(consulta);

  const vehiculos = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Vehiculo, "id">),
  }));

  const ultimoDocumento: Cursor = snapshot.docs[snapshot.docs.length - 1] ?? null;

  return { vehiculos, ultimoDocumento };
}
