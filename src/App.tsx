import { useState } from "react";
import ProductoForm from "./components/ProductoForm";
import ProductoLista from "./components/ProductoLista";
import type { Producto } from "./services/productoService";

export default function App() {
  const [productoSeleccionado, setProductoSeleccionado] =
    useState<Producto | null>(null);

  const [aviso, setAviso] = useState("");

  const handleGuardado = (mensaje: string) => {
    setAviso(mensaje);
    setProductoSeleccionado(null);
  };

  const handleEditar = (producto: Producto) => {
    setAviso("");
    setProductoSeleccionado(producto);
  };

  const handleEliminado = (id: string) => {
    if (productoSeleccionado?.id === id) {
      setProductoSeleccionado(null);
    }
    setAviso("Producto eliminado correctamente");
  };

  return (
    <div className="app">
      {aviso && <p className="aviso">{aviso}</p>}
      <ProductoForm
        key={productoSeleccionado?.id ?? "nuevo"}
        productoSeleccionado={productoSeleccionado}
        onGuardado={handleGuardado}
        onCancelar={() => {
          setAviso("");
          setProductoSeleccionado(null);
        }}
      />
      <ProductoLista
        onEditar={handleEditar}
        onEliminado={handleEliminado}
      />
    </div>
  );
}
