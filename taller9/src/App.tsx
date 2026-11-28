import { useEffect, useState, type FormEvent } from "react";
import {
  buscarVideojuegos,
  TAMANO_PAGINA,
  type Cursor,
  type Filtro,
  type Videojuego,
} from "./services/videojuegoService";

const GENEROS = ["Acción", "Aventura", "Carreras", "Deportes", "Pelea", "RPG", "Shooter"];
const PLATAFORMAS = ["PlayStation 4", "PlayStation 5"];
const DESARROLLADORAS = [
  "CD Projekt Red",
  "EA Sports",
  "Insomniac Games",
  "Konami",
  "Naughty Dog",
  "Rockstar Games",
  "Santa Monica Studio",
];

type Patron = Filtro["patron"];

const PATRONES: { valor: Patron; texto: string }[] = [
  { valor: "catalogo", texto: "Catálogo completo (A-Z)" },
  { valor: "genero", texto: "Por género, mejor calificados primero" },
  { valor: "plataformaPrecio", texto: "Por plataforma y rango de precio" },
  { valor: "multijugador", texto: "Multijugador desde un año" },
  { valor: "desarrolladora", texto: "Por desarrolladora" },
];

export default function App() {
  const [patron, setPatron] = useState<Patron>("catalogo");
  const [genero, setGenero] = useState(GENEROS[0]);
  const [plataforma, setPlataforma] = useState(PLATAFORMAS[0]);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(60);
  const [desde, setDesde] = useState(2020);
  const [desarrolladora, setDesarrolladora] = useState(DESARROLLADORAS[0]);

  const [filtroActivo, setFiltroActivo] = useState<Filtro>({ patron: "catalogo" });
  const [videojuegos, setVideojuegos] = useState<Videojuego[]>([]);
  const [pagina, setPagina] = useState(1);
  const [cursores, setCursores] = useState<Cursor[]>([]);
  const [hayMas, setHayMas] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const cargarPagina = async (filtro: Filtro, numero: number, cursor: Cursor) => {
    setCargando(true);
    setError("");
    try {
      const { videojuegos, ultimoDocumento } = await buscarVideojuegos(filtro, cursor);

      if (videojuegos.length === 0 && numero > 1) {
        setHayMas(false);
        return;
      }

      setVideojuegos(videojuegos);
      setPagina(numero);
      setHayMas(videojuegos.length === TAMANO_PAGINA);
      setCursores((anteriores) => {
        const nuevos = numero === 1 ? [] : [...anteriores];
        nuevos[numero - 1] = ultimoDocumento;
        nuevos.length = numero;
        return nuevos;
      });
    } catch (e) {
      console.error(e);
      setError((e as Error).message);
      setVideojuegos([]);
      setPagina(numero);
      setHayMas(false);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPagina({ patron: "catalogo" }, 1, null);
  }, []);

  const construirFiltro = (): Filtro => {
    switch (patron) {
      case "genero":
        return { patron, genero };
      case "plataformaPrecio":
        return { patron, plataforma, min, max };
      case "multijugador":
        return { patron, desde };
      case "desarrolladora":
        return { patron, desarrolladora };
      default:
        return { patron: "catalogo" };
    }
  };

  const handleBuscar = (e: FormEvent) => {
    e.preventDefault();
    const filtro = construirFiltro();
    setFiltroActivo(filtro);
    cargarPagina(filtro, 1, null);
  };

  const handleSiguiente = () => {
    cargarPagina(filtroActivo, pagina + 1, cursores[pagina - 1]);
  };

  const handleAnterior = () => {
    cargarPagina(filtroActivo, pagina - 1, pagina > 2 ? cursores[pagina - 3] : null);
  };

  return (
    <div className="contenedor">
      <header className="encabezado">
        <h1>🎮 GameFinder</h1>
        <p>Catálogo de videojuegos de PlayStation 4 y PlayStation 5</p>
      </header>

      <form className="panel" onSubmit={handleBuscar}>
        <label>
          Consulta
          <select value={patron} onChange={(e) => setPatron(e.target.value as Patron)}>
            {PATRONES.map((p) => (
              <option key={p.valor} value={p.valor}>
                {p.texto}
              </option>
            ))}
          </select>
        </label>

        {patron === "genero" && (
          <label>
            Género
            <select value={genero} onChange={(e) => setGenero(e.target.value)}>
              {GENEROS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
        )}

        {patron === "plataformaPrecio" && (
          <>
            <label>
              Plataforma
              <select value={plataforma} onChange={(e) => setPlataforma(e.target.value)}>
                {PLATAFORMAS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label>
              Precio mínimo
              <input type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} />
            </label>
            <label>
              Precio máximo
              <input type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} />
            </label>
          </>
        )}

        {patron === "multijugador" && (
          <label>
            Desde el año
            <input type="number" value={desde} onChange={(e) => setDesde(Number(e.target.value))} />
          </label>
        )}

        {patron === "desarrolladora" && (
          <label>
            Desarrolladora
            <select value={desarrolladora} onChange={(e) => setDesarrolladora(e.target.value)}>
              {DESARROLLADORAS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
        )}

        <button type="submit" disabled={cargando}>
          Buscar
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {cargando && <p className="estado">Cargando...</p>}
      {!cargando && !error && videojuegos.length === 0 && (
        <p className="estado">No se encontraron videojuegos</p>
      )}

      <section className="grilla">
        {videojuegos.map((v) => (
          <article key={v.id} className="tarjeta">
            <div className="tarjeta-cabecera">
              <span className="id">{v.id}</span>
              <span className="nota">⭐ {v.calificacion.toFixed(1)}</span>
            </div>
            <h2>{v.titulo}</h2>
            <p className="etiquetas">
              <span>{v.genero}</span>
              <span>{v.plataforma}</span>
              <span>{v.anio}</span>
              {v.multijugador && <span className="multi">Multijugador</span>}
            </p>
            <p className="detalle">
              {v.detalles.desarrolladora} · {v.detalles.clasificacion} · {v.detalles.duracionHoras} h
            </p>
            <p className="precio">{v.precio === 0 ? "Gratis" : `$${v.precio.toFixed(2)}`}</p>
          </article>
        ))}
      </section>

      <nav className="paginacion">
        <button onClick={handleAnterior} disabled={pagina === 1 || cargando}>
          Anterior
        </button>
        <span>Página {pagina}</span>
        <button onClick={handleSiguiente} disabled={!hayMas || cargando}>
          Siguiente
        </button>
      </nav>
    </div>
  );
}
