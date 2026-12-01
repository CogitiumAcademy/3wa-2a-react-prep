import { useReducer } from "react";
import { reducer, initialState, CharContext } from "./reducer";

type Props = {
  children: React.ReactNode;
};

const CharProvider = ({ children }: Props) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CharContext.Provider value={[state, dispatch]}>
      {children}
    </CharContext.Provider>
  );
};

export default CharProvider;
