const shoppingList = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];

function ShoppingList() {
  return (
    <ul className="stacked-list">
      {shoppingList.map((item) => (
        <li
          key={item}
          style={{
            textDecoration: item === "Eggs" ? "line-through" : "none",
            opacity: item === "Eggs" ? 0.5 : 1,
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default ShoppingList;

