import { useContext } from "react";
import { CharContext } from "../reducer/reducer";

const TextForm = () => {
  const [state, dispatch] = useContext(CharContext);
  const { content, colors, color, sizes, size, message } = state;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "ON_CHANGE", value: e.target.value });
  };

 const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
  if (e.target.name === "color") {
    dispatch({
      type: "SET_COLOR",
      value: e.target.value,
    });
  } else if (e.target.name === "size") {
    dispatch({
      type: "SET_SIZE",
      value: Number(e.target.value),
    });
  }
};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "ADD" });
  };

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        {message && <p className="message">{message}</p>}

        <div className="form-group">
          <label htmlFor="content">Texte :</label>
          <input
            id="content"
            value={content}
            name="content"
            onChange={handleChange}
          />
          
        </div>

        <div className="form-group">
          <label htmlFor="color">Couleur :</label>
          <select id="color" name="color" value={color} onChange={handleSelect}>
            {colors.map((c, i) => (
              <option key={i} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="size">Taille :</label>
          <select id="size" name="size" value={size} onChange={handleSelect}>
            {sizes.map((s, i) => (
              <option key={i} value={s}>
                {s}px
              </option>
            ))}
          </select>
        </div>

        <button className="submit-btn" type="submit">
          Valider
        </button>
      </form>
    </>
  );
};

export default TextForm;
