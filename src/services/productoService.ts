import {
  addDoc,
  collection,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
  onSnapshot,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "../firebase";

export interface Producto {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

export async function crearProducto(
  nombre: string,
  precio: number,
  stock: number,
  categoria: string
): Promise<string> {
  const docRef = await addDoc(collection(db, "productos"), {
    nombre,
    precio,
    stock,
    categoria,
  });
  return docRef.id;
}

export async function obtenerProductos(): Promise<Producto[]> {
  const snapshot = await getDocs(collection(db, "productos"));
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    nombre: doc.data().nombre,
    precio: doc.data().precio,
    stock: doc.data().stock,
    categoria: doc.data().categoria,
  }));
}

export function escucharProductos(
  onProductos: (productos: Producto[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, "productos"),
    (querySnapshot) => {
      const productos: Producto[] = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        nombre: doc.data().nombre,
        precio: doc.data().precio,
        stock: doc.data().stock,
        categoria: doc.data().categoria,
      }));
      onProductos(productos);
    },
    (error) => onError?.(error)
  );
}

export async function actualizarProducto(
  id: string,
  nombre: string,
  precio: number,
  stock: number,
  categoria: string
): Promise<void> {
  await updateDoc(doc(db, "productos", id), {
    nombre,
    precio,
    stock,
    categoria,
  });
}

export async function eliminarProducto(id: string): Promise<void> {
  await deleteDoc(doc(db, "productos", id));
}
