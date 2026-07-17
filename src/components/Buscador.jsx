import { buscarContactos } from "../contactos";

function Buscador() {
  return (
    <input
      type="text"
      id="buscador"
      placeholder="Buscar por nombre..."
      onChange={buscarContactos}
    />
  );
}

export default Buscador;
