export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Espérance Ekra",
    role: "Fondatrice & Gérante",
    company: "Desymtech",
    quote: "Mon Bara a de l'allure !",
  },
  {
    name: "Narcisse AKA",
    role: "Co-fondateur",
    company: "Desymtech",
    quote: "On commence à sentir la synergie d'une équipe sur votre production.",
  },
  {
    name: "Adama Kanté",
    role: "Proxy Market Group",
    company: "",
    quote: "Les gens apprécient ton travail. Bravo en tout cas.",
  },
  {
    name: "ATHE Danzo Gomez",
    role: "Directeur de l'Informatique et des TIC au CSCTICAO",
    company: "",
    quote: "Beau travail, mes félicitations.",
  },
];

export const testimonialMarqueeColumns: { indices: number[] }[] = [
  { indices: [0, 2, 1] },
  { indices: [1, 3, 0] },
  { indices: [2, 0, 3] },
  { indices: [3, 1, 2] },
  { indices: [0, 3, 1] },
  { indices: [1, 2, 0] },
];
