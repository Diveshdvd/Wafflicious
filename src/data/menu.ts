export type MenuId =
  | "waffle-wich"
  | "waffle-cakes"
  | "mini-pancakes"
  | "popsicles"
  | "bowls";
export interface MenuGroup {
  id: MenuId;
  title: string;
  items: [string, number, number][];
}
export const menu: MenuGroup[] = [
  {
    id: "waffle-wich",
    title: "Waffle-Wich",
    items: [
      ["Belgian Chocolate Dark / Milk", 150, 170],
      ["Dark & White Waffle", 150, 170],
      ["Milk & White Waffle", 150, 170],
      ["Strawberry Waffle", 160, 180],
      ["Blueberry Waffle", 160, 180],
      ["Orange Waffle", 160, 180],
      ["Triple Chocolate Waffle", 160, 180],
      ["Kit Kat Waffle", 160, 180],
      ["Oreo Waffle", 160, 180],
      ["Brownie Waffle", 170, 190],
      ["Naughty Nutella Waffle", 190, 210],
      ["Red Velvet Waffle (White Choc.)", 200, 220],
      ["Red Velvet Waffle (Blueberry)", 200, 220],
      ["Red Velvet Waffle (Cream Cheese)", 220, 240],
      ["Biscoff Waffle", 220, 240],
      ["Pista Kunafa Waffle", 230, 250],
    ],
  },
  {
    id: "waffle-cakes",
    title: "Waffle Cakes",
    items: [
      ["Kitkat Waffle Cake", 270, 450],
      ["Gems Waffle Cake", 270, 450],
      ["Oreo Waffle Cake", 270, 450],
      ["Triple Chocolate Waffle Cake", 290, 470],
      ["Nutella Waffle Cake", 320, 500],
      ["Red Velvet Waffle Cake", 320, 500],
      ["Red Velvet Strawberry (Seasonal)", 350, 550],
      ["Biscoff Waffle Cake", 350, 550],
    ],
  },
  {
    id: "mini-pancakes",
    title: "Mini Pancakes",
    items: [
      ["Belgian Dark Chocolate Mini Pancake", 140, 160],
      ["Belgian Milk Chocolate Mini Pancake", 140, 160],
      ["Milk & Dark Mini Pancake", 150, 170],
      ["Dark & White Mini Pancake", 150, 170],
      ["Triple Chocolate Mini Pancake", 150, 170],
      ["Kit Kat Mini Pancake", 150, 170],
      ["Oreo Mini Pancake", 150, 170],
      ["Brownie Mini Pancake", 160, 180],
      ["Naughty Nutella Mini Pancake", 180, 200],
      ["Red Velvet Mini Pancake", 180, 200],
      ["Biscoff Mini Pancake", 200, 220],
      ["Pista Kunafa Mini Pancake", 200, 220],
    ],
  },
  {
    id: "popsicles",
    title: "Popsicles",
    items: [
      ["Milk Chocolate Popsicle", 70, 90],
      ["Dark Chocolate Popsicle", 70, 90],
      ["Milk & White Popsicle", 80, 100],
      ["Dark & White Popsicle", 80, 100],
      ["Triple Chocolate Popsicle", 100, 120],
      ["Kit Kat Popsicle", 100, 120],
      ["Gems Popsicle", 100, 120],
      ["Oreo Popsicle", 100, 120],
      ["Brownie Popsicle", 110, 130],
      ["Naughty Nutella Popsicle", 120, 140],
      ["Red Velvet Popsicle", 130, 150],
      ["Biscoff Popsicle", 140, 160],
    ],
  },
  {
    id: "bowls",
    title: "Brownie / Waffle Bowls",
    items: [
      ["Triple Chocolate Bowl", 150, 170],
      ["Kitkat Bowl", 150, 170],
      ["Oreo Bowl", 150, 170],
      ["Nutella Bowl", 180, 200],
      ["Red-Velvet Bowl (Waffle Bowl)", 180, 200],
      ["Biscoff Bowl", 200, 220],
      ["Pista Kunafa Bowl", 200, 220],
      ["Strawberry Choc. Bowl (Seasonal)", 220, 240],
      ["Mango Choc. Bowl (Seasonal)", 220, 240],
    ],
  },
];
