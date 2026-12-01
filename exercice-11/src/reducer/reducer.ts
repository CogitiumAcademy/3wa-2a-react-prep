import { createContext } from "react";

export type Style = {
  id: number;
  content: string;
  color: string;
  size: number;
};

export type State = {
  content: string;
  colors: string[];
  color: string;
  sizes: number[];
  size: number;
  styles: Style[];
  message: string;
};

export type Action =
  | { type: "ON_CHANGE"; value: string }
  | { type: "SET_COLOR"; value: string }
  | { type: "SET_SIZE"; value: number }
  | { type: "ADD" }
  | { type: "DELETE"; id: number }
  | { type: "RESET" };

export const initialState: State = {
  content: "",

  colors: ["palevioletred", "tomato"],
  color: "palevioletred",
  sizes: [15, 16, 17, 18, 19, 20],
  size: 15,
  styles: [],
  message: "",
};

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ON_CHANGE": {   
      return { ...state, content: action.value};
    }
    case "SET_COLOR":
      return { ...state, color: action.value };

    case "SET_SIZE":
      return { ...state, size: action.value };
    

    case "ADD":
      if (!state.content.trim()) {
        return { ...state, message: "Le champ texte est vide." };
      }
      if (
        !state.colors.includes(state.color) ||
        !state.sizes.includes(Number(state.size))
      ) {
        return { ...state, message: "Erreur dans la sélection de style." };
      }

      return {
        ...state,
        message: "Message ajouté !",
        content: "",
        color: "palevioletred",
        size: 15,
        styles: [
          ...state.styles,
          {
            id: Date.now() + Math.floor(Math.random() * 1000),
            content: state.content,
            color: state.color,
            size: Number(state.size),
          },
        ],
      };

    case "DELETE":
      return {
        ...state,
        styles: state.styles.filter((s) => s.id !== action.id),
      };

    case "RESET":
      return { ...state, message: "" };

    default:
      return state;
  }
};

export const CharContext = createContext<[State, React.Dispatch<Action>]>(
  {} as any
);
