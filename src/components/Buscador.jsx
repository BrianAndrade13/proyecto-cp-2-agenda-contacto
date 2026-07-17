import { buscarContactos } from "../contactos";

function Buscador() {
  return (
    <input
      type="text"
      id="buscador"
      placeholder="Buscar por nombre..."
      onChange={buscarContactos}
      style={{ width: "100%", padding: "10px", marginBottom: "20px", boxSizing: "border-box" }}
    />
  );
}

export default Buscador;
