import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type DocumentData,
  type QueryConstraint,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "../firebase";

export interface Videojuego {
  id: string;
  titulo: string;
  genero: string;
  plataforma: string;
  precio: number;
  calificacion: number;
  multijugador: boolean;
  anio: number;
  detalles: {
    desarrolladora: string;
    clasificacion: string;
    duracionHoras: number;
  };
}

export type Filtro =
  | { patron: "catalogo" }
  | { patron: "genero"; genero: string }
  | { patron: "plataformaPrecio"; plataforma: string; min: number; max: number }
  | { patron: "multijugador"; desde: number }
  | { patron: "desarrolladora"; desarrolladora: string };

export type Cursor = QueryDocumentSnapshot<DocumentData> | null;

export const TAMANO_PAGINA = 10;

function condiciones(filtro: Filtro): QueryConstraint[] {
  switch (filtro.patron) {
    case "genero":
      return [where("genero", "==", filtro.genero), orderBy("calificacion", "desc")];
    case "plataformaPrecio":
      return [
        where("plataforma", "==", filtro.plataforma),
        where("precio", ">=", filtro.min),
        where("precio", "<=", filtro.max),
        orderBy("precio", "asc"),
      ];
    case "multijugador":
      return [
        where("multijugador", "==", true),
        where("anio", ">=", filtro.desde),
        orderBy("anio", "desc"),
      ];
    case "desarrolladora":
      return [
        where("detalles.desarrolladora", "==", filtro.desarrolladora),
        orderBy("titulo", "asc"),
      ];
    default:
      return [orderBy("titulo", "asc")];
  }
}

export async function buscarVideojuegos(filtro: Filtro, cursor: Cursor) {
  const restricciones = condiciones(filtro);

  if (cursor) {
    restricciones.push(startAfter(cursor));
  }

  restricciones.push(limit(TAMANO_PAGINA));

  const snapshot = await getDocs(query(collection(db, "videojuegos"), ...restricciones));

  const videojuegos = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Videojuego, "id">),
  }));

  const ultimoDocumento: Cursor = snapshot.docs[snapshot.docs.length - 1] ?? null;

  return { videojuegos, ultimoDocumento };
}
