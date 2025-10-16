import { useState } from "react";

function ControlledForm() {
  console.log("%c🔄 ControlledForm renderizó", "color: red; font-weight: bold;");
  console.count("controlled form count:")

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("%c📤 ControlledForm → handleSubmit ejecutado", "color: orange;");
    console.log("Valores actuales:", { name, email });
    alert(`Nombre: ${name}\nEmail: ${email}`);
  };

  const handleNameChange = (e) => {
    console.log("%c✏️ handleNameChange ejecutado", "color: teal;");
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    console.log("%c✏️ handleEmailChange ejecutado", "color: teal;");
    setEmail(e.target.value);
  };

  return (
    <div className="form-box">
      <form onSubmit={handleSubmit} className="form">
        <label>
          Nombre:
          <input
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="Tu nombre"
            maxlength="30"
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="correo@ejemplo.com"
          />
        </label>

        <button type="submit">Enviar</button>
      </form>

      <div className="preview">
        <h4>Vista previa (React sabe los valores):</h4>
        <p>
          <strong>Nombre:</strong> {name || "—"}
        </p>
        <p>
          <strong>Email:</strong> {email || "—"}
        </p>
      </div>
    </div>
  );
}

export default ControlledForm;
