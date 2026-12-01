import { useContext, useEffect } from "react";
import { CharContext } from "../reducer/reducer";

const TextList = () => {
  const [state, dispatch] = useContext(CharContext);
  const { styles } = state;

  const handleDelete = (id: number) => {
    dispatch({ type: "DELETE", id });
  };

  useEffect(() => {
    dispatch({ type: "RESET" });
  }, []);

  return (
    <div className="list">
      {styles.map((s) => (
        <div className="item" key={s.id}>
          <p
            className="text-preview"
            style={{ color: s.color, fontSize: `${s.size}px` }}
          >
            {s.content}
          </p>
          <button className="delete-btn" onClick={() => handleDelete(s.id)}>
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
};

export default TextList;
