const products = [
  { name: "Jacket", price: 5000, discount: 10, productId: 1 },
  { name: "Shoes", price: 3000, discount: 5, productId: 2 },
  { name: "T-shirt", price: 1000, discount: 0, productId: 3 },
  { name: "Jeans", price: 3000, discount: 15, productId: 4 },
];

export default function ProductList() {
  return (
    <div>
      <ul>
        {products.map((product) => {
          if (product.name === "Shoes") {
            return <li key={product.productId}>{product.name} | Free of cost!</li>;
          } else {
            return (
              <li key={product.productId}>
                {product.name} | {product.price - product.price * (product.discount / 100)}
              </li>
            );
          }
        })}
      </ul>
    </div>
  );
}
