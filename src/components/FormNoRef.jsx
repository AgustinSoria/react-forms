const FormNoRef = () => {
//   console.count("FormNoRef also renders... once at least");
  const handleSubmit = (e) => {
    e.preventDefault();
    const tempSelected = e.target.cold.checked ? "Fria" : e.target.hot.checked ? "Caliente" : e.target.neutral.checked ? "neutral" : alert("por favor elija una temperatura")
    console.log("target: ", e.target);
    console.log("title.value: ", e.target.title.value);
    console.log("colorCode.value: ", e.target.colorCode.value); 
    console.log("temperatura ", tempSelected); 
    console.log("rating.value: ", e.target.rating.value); 

  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="title">title: </label>
        <input id="title" type="text" required />
        <br />
        <br />
        <label htmlFor="colorCode">code: </label>
        <input id="colorCode" type="color" required />
        <br />
        <select name="rating" id="rating">
          <option value="bad">bad</option>
          <option value="regular">regular</option>
          <option value="good">good</option>
          <option value="veryGood">very good</option>
        </select>
        <br />
        <input type="radio" name="temp" id="neutral" value="neutral"
        />
        <label htmlFor="neutral">Neutral</label>
        <input type="radio" name="temp" id="cold" value="cold" />
        <label htmlFor="cold">Cold</label>
        <input type="radio" name="temp" id="hot" value="hot" />
        <label htmlFor="hot">Hot</label>
        <br />
        <input type="submit" value={"add"} />
      </form>

    </div>
  );
};

export default FormNoRef;