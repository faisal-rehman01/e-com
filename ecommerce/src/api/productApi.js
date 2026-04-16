export async function fetchProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error("API Failed!!");

    const data = await res.json();
    return data.map(p => ({
      ...p,
      availableQty: 5 + Math.floor(Math.random() * 5)
    }));
  } catch (err) {
    console.log(err);
    return [
      {
        id: 1,
        title: "Fallback Product",
        price: 100,
        image: "https://via.placeholder.com/150",
        availableQty: 10
      }
    ];
  }
}
