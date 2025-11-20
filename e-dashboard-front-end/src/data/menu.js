const menuData = [
  {
    id: "biryani-rice",
    title: "Biryani/Rice",
    items: [
      {
        id: "chicken-fried-rice",
        title: "Chicken Fried Rice",
        image:
          "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 130, full: 220 },
      },
      {
        id: "veg-fried-rice",
        title: "Veg Fried Rice",
        image:
          "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 110, full: 200 },
      },
      {
        id: "fish-biryani",
        title: "Fish Biryani",
        image:
          "https://media.istockphoto.com/photos/king-fish-biryani-with-raita-served-in-a-golden-dish-isolated-on-dark-picture-id1409942571",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 200, full: 320 },
      },
      {
        id: "chicken-biryani",
        title: "Chicken Biryani",
        image:
          "https://cdn.pixabay.com/photo/2019/11/04/12/16/rice-4601049__340.jpg",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 170, full: 300 },
      },
      {
        id: "veg-biryani",
        title: "Veg Biryani",
        image:
          "https://media.istockphoto.com/photos/veg-biryani-picture-id1363306527",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 150, full: 260 },
      },
      {
        id: "prawns-fried-rice",
        title: "Prawns Fried Rice",
        image:
          "https://cdn.pixabay.com/photo/2018/03/23/08/27/thai-fried-rice-3253027__340.jpg",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 120, full: 220 },
      },
    ],
  },

  {
    id: "starter",
    title: "Starter",
    items: [
      {
        id: "chilli-paneer",
        title: "Chilli Paneer",
        image:
          "https://media.istockphoto.com/photos/spicy-paneer-or-chilli-paneer-or-paneer-tikka-picture-id697316634",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 120, full: 200 },
      },
      {
        id: "paneer-65",
        title: "Paneer 65",
        image:
          "https://media.istockphoto.com/photos/paneer-tikka-kabab-in-red-sauce-picture-id1257507446",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 150, full: 260 },
      },
      {
        id: "chicken-tikka",
        title: "Chicken Tikka",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 170, full: 300 },
      },
      {
        id: "paneer-tikka",
        title: "Paneer Tikka",
        image:
          "https://media.istockphoto.com/photos/paneer-tikka-at-skewers-picture-id1186759790",
        sizes: [
          { key: "half", label: "half" },
          { key: "full", label: "full" },
        ],
        priceMap: { half: 170, full: 250 },
      },
    ],
  },

  {
    id: "pizza",
    title: "Pizza",
    items: [
      {
        id: "chicken-cheese-pizza",
        title: "Chicken Cheese Pizza",
        image:
          "https://media.istockphoto.com/photos/double-topping-pizza-picture-id1074109872",
        sizes: [
          { key: "regular", label: "regular" },
          { key: "medium", label: "medium" },
          { key: "large", label: "large" },
        ],
        priceMap: { regular: 120, medium: 230, large: 350 },
      },
      {
        id: "mix-veg-pizza",
        title: "Mix Veg Pizza",
        image:
          "https://media.istockphoto.com/photos/chinese-food-veg-pizza-picture-id1341905237",
        sizes: [
          { key: "regular", label: "regular" },
          { key: "medium", label: "medium" },
          { key: "large", label: "large" },
        ],
        priceMap: { regular: 100, medium: 200, large: 300 },
      },
    ],
  },
];

export default menuData;
