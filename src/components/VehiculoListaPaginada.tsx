import { useEffect, useState } from "react";
import {
  obtenerPaginaVehiculos,
  TAMANO_PAGINA,
  type Cursor,
  type Vehiculo,
} from "../services/vehiculoService";

export default function VehiculoListaPaginada() {
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  const [pagina, setPagina] = useState(1);
  const [cursores, setCursores] = useState<Cursor[]>([]);
  const [cargando, setCargando] = useState(true);
  const [hayMas, setHayMas] = useState(false);

  const cargarPagina = async (numero: number, cursor: Cursor) => {
    setCargando(true);
    try {
      const { vehiculos, ultimoDocumento } = await obtenerPaginaVehiculos(cursor);

      if (vehiculos.length === 0 && numero > 1) {
        setHayMas(false);
        return;
      }

      setVehiculos(vehiculos);
      setPagina(numero);
      setHayMas(vehiculos.length === TAMANO_PAGINA);
      setCursores((anteriores) => {
        const nuevos = [...anteriores];
        nuevos[numero - 1] = ultimoDocumento;
        nuevos.length = numero;
        return nuevos;
      });
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPagina(1, null);
  }, []);

  const handleSiguiente = () => {
    cargarPagina(pagina + 1, cursores[pagina - 1]);
  };

  const handleAnterior = () => {
    const cursor = pagina > 2 ? cursores[pagina - 3] : null;
    cargarPagina(pagina - 1, cursor);
  };

  const inicio = (pagina - 1) * TAMANO_PAGINA + 1;

  return (
    <div className="lista">
      <h1>Vehículos</h1>
      <p className="pagina-info">
        Página {pagina} · registros {inicio} a {inicio + vehiculos.length - 1}
      </p>

      {cargando && <p>Cargando...</p>}

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Tipo</th>
            <th>Año</th>
            <th>Precio</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {vehiculos.map((v, i) => (
            <tr key={v.id}>
              <td>{inicio + i}</td>
              <td>{v.marca}</td>
              <td>{v.modelo}</td>
              <td>{v.tipo}</td>
              <td>{v.anio}</td>
              <td>${v.precio.toLocaleString()}</td>
              <td>{v.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="paginacion">
        <button onClick={handleAnterior} disabled={pagina === 1 || cargando}>
          Anterior
        </button>
        <span>Página {pagina}</span>
        <button onClick={handleSiguiente} disabled={!hayMas || cargando}>
          Siguiente
        </button>
      </div>
    </div>
  );
}
