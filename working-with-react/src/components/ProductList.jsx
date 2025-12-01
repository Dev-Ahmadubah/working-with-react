const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Headphones", price: 200 },
  { id: 3, name: "Mouse", price: 50 },
];

function ProductList() {
  return (
    <ul className="stacked-list">
      {products.map((product) => (
        <li
          key={product.id}
          style={{
            color: product.price > 500 ? "#c0392b" : "inherit",
            fontWeight: product.price > 500 ? 600 : 400,
          }}
        >
          {product.name} - ${product.price}
        </li>
      ))}
    </ul>
  );
}

export default ProductList;

