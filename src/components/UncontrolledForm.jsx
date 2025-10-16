import { useRef, useState } from "react";

function UncontrolledForm() {
  console.log("%c🔄 UncontrolledForm renderizó", "color: purple; font-weight: bold;");
  console.count("uncontrolled Form count: ")

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const [values, setValues] = useState({ name: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("%c📤 UncontrolledForm → handleSubmit ejecutado", "color: orange;");
    console.log("Valores del DOM:", {
      name: nameRef.current.value,
      email: emailRef.current.value,
    });
    alert(`Nombre: ${nameRef.current.value}\nEmail: ${emailRef.current.value}`);
  };

  const showValues = () => {
    console.log("%c👁 showValues ejecutado", "color: teal;");
    setValues({
      name: nameRef.current.value,
      email: emailRef.current.value,
    });
  };

  return (
    <div className="form-box">
      <form onSubmit={handleSubmit} className="form">
        <label>
          Nombre:
          <input type="text" ref={nameRef} placeholder="Tu nombre" />
        </label>

        <label>
          Email:
          <input type="email" ref={emailRef} placeholder="correo@ejemplo.com" />
        </label>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button type="submit">Enviar</button>
          <button type="button" onClick={showValues}>
            Mostrar valores
          </button>
        </div>
      </form>

      <div className="preview">
        <h4>Vista previa (React NO sabe los valores):</h4>
        <p>
          <strong>Nombre:</strong> {values.name || "—"}
        </p>
        <p>
          <strong>Email:</strong> {values.email || "—"}
        </p>
      </div>
    </div>
  );
}

export default UncontrolledForm;
