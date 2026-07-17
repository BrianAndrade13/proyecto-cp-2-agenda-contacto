import { guardarContacto } from "../contactos";

function FormularioContacto() {
  return (
    <div
      id="formulario"
      style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}
    >
      <input type="text" id="nombreContacto" placeholder="Nombre" style={{ padding: "10px" }} />
      <input type="text" id="correoContacto" placeholder="Correo" style={{ padding: "10px" }} />
      <input type="text" id="telefonoContacto" placeholder="Teléfono" style={{ padding: "10px" }} />
      <button id="btnGuardar" type="button" onClick={guardarContacto} style={{ padding: "10px" }}>
        Guardar
      </button>
    </div>
  );
}

export default FormularioContacto;
