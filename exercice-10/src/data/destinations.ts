// src/data/destinations.ts
export type Destination = {
  id: number;
  name: string;
  country: string;
  duration: string; // ex : "7 jours"
  price: number;    // ex : 1299
  description: string;
  img: string;     // URL de l'image
};

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Séjour à Lisbonne",
    country: "Portugal",
    duration: "5 jours",
    price: 750,
    description: "Découvrez les ruelles colorées, les trams et les pasteis de nata.",
    img: "/img/lisbonne.jpg",
  },
  {
    id: 2,
    name: "Road trip en Islande",
    country: "Islande",
    duration: "8 jours",
    price: 1890,
    description: "Entre volcans, glaciers et aurores boréales, un voyage inoubliable.",
    img: "/img/islande.jpg",
  },
  {
    id: 3,
    name: "City trip à Tokyo",
    country: "Japon",
    duration: "6 jours",
    price: 2100,
    description: "Plongez dans la culture japonaise entre traditions et technologies.",
    img: "/img/tokyo.jpg",
  },
];
