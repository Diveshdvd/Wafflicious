/** Supply the two store-specific delivery URLs when they are available. */
const address =
  "Shop No. 8, Chandra Bhaga Park, Near Parsik Cafe, Parsik Nagar, Kalwa West, Thane 400605, Maharashtra, India.";
export const store = {
  name: "Wafflicious",
  address,
  maps:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(address),
  instagram: "https://www.instagram.com/wafflicious_kalwa/",
  handle: "@wafflicious_kalwa",
  people: [
    {
      name: "Mr. Ankit Solanki",
      number: "+91 8080014300",
      tel: "tel:+918080014300",
    },
    {
      name: "Ms. Priya Kharat",
      number: "+91 8828675064",
      tel: "tel:+918828675064",
    },
  ],
  delivery: [
    { name: "Zomato", url: "" },
    { name: "Swiggy", url: "" },
  ],
  gallery: [
    {
      file: "wich.webp",
      title: "Waffle-Wich",
      alt: "Chocolate waffle in its serving sleeve",
      target: "waffle-wich",
    },
    {
      file: "cake.webp",
      title: "Waffle Cakes",
      alt: "Round waffle cake with chocolate drizzle",
      target: "waffle-cakes",
    },
    {
      file: "pancakes.webp",
      title: "Mini Pancakes",
      alt: "Tray of mini pancakes drizzled with white and dark chocolate",
      target: "mini-pancakes",
    },
    {
      file: "popsicle.webp",
      title: "Popsicles",
      alt: "Chocolate-coated dessert popsicle with a white drizzle",
      target: "popsicles",
    },
  ],
};
