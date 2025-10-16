import Form from "./components/Form";
import FormNoRef from "./components/FormNoRef";
import UncontrolledForm from "./components/UncontrolledForm";
import ControlledForm from "./components/ControlledForm";


function App() {

  return (
    <>
     <h2>Forms en react</h2>
    <h3> Form con uso de useRef </h3>
     <Form />

     <h3>Form SIN uso de useRef</h3>
     <FormNoRef />
 <div className="container">
      

      <section>
        <h2>Formulario Controlado</h2>
        <p>
          En este tipo, los inputs están sincronizados con el estado mediante <code>useState</code>.
        </p>
        <ControlledForm />
      </section>

      <section>
        <h2>Formulario NO Controlado</h2>
        <p>
          En este caso, los inputs no dependen del estado de React. Se accede a ellos mediante <code>ref</code> o directamente del DOM.
        </p>
        <UncontrolledForm />
      </section>
    </div>

    </>
  )
}

export default App
