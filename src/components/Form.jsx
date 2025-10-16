import { useRef } from "react";
const Form = () => {
  
    const title = useRef();
    const code = useRef();
    const rating = useRef();
    const tempNeutral = useRef();
    const tempCold = useRef();
    const tempHot = useRef();


  const handleSubmit = (e) => {
    e.preventDefault();
    const tempSelected = tempNeutral.current.checked ? "temperatura neutral" : tempCold.current.checked ? "temperatura Fria" : tempHot.current.checked ? "temperatura Caliente" : alert("elija una temperatura por favor");
    console.log(title.current.value);
    console.log(code.current.value);
    console.log(rating.current.value);
    console.log(tempSelected);

  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="Title">title: </label>
        <input ref={title} id="Title" type="text" required />
        <br />
        <br />
        <label htmlFor="colorCode">Color Hex Code: </label>
        <input ref={code} id="colorCode" type="color" required />
        <br />
        <select ref={rating} name="rating" id="rating">
          <option value="bad">bad</option>
          <option value="regular">regular</option>
          <option value="good">good</option>
          <option value="veryGood">very good</option>
          <option value="excellent">excellent</option>
        </select>
        <br />
        <input ref={tempNeutral} type="radio" name="temp" id="neutral" value="neutral"
        />
        <label htmlFor="neutral">Neutral</label>
        <input ref={tempCold} type="radio" name="temp" id="cold" value="cold" />
        <label htmlFor="cold">Cold</label>
        <input ref={tempHot} type="radio" name="temp" id="hot" value="hot" />
        <label htmlFor="hot">Hot</label>
        <br />
        <input type="submit" value={"Agregar"} />
      </form>

    </div>
  );
};

export default Form;