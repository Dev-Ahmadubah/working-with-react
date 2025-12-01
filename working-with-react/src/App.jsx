import ShoppingList from "./components/ShoppingList.jsx";
import ProductList from "./components/ProductList.jsx";
import MenuCategories from "./components/MenuCategories.jsx";
import BookList from "./components/BookList.jsx";
import AnimalFilter from "./components/AnimalFilter.jsx";
import StudentGroups from "./components/StudentGroups.jsx";
import MessageList from "./components/MessageList.jsx";

const exercises = [
  { title: "Exercise 1: Shopping List", component: ShoppingList },
  { title: "Exercise 2: Product List", component: ProductList },
  { title: "Exercise 3: Menu Categories", component: MenuCategories },
  { title: "Exercise 4: Book List", component: BookList },
  { title: "Exercise 5: Animal Filter", component: AnimalFilter },
  { title: "Exercise 6: Student Groups", component: StudentGroups },
  { title: "Exercise 7: Message List", component: MessageList },
];

function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Mapping Techniques Showcase</h1>
        <p>
          A compact gallery of list rendering patterns, conditional styling, and
          data transformations using functional React components.
        </p>
      </header>
      <section className="exercise-grid">
        {exercises.map(({ title, component: Component }) => (
          <article key={title} className="exercise-card">
            <h2>{title}</h2>
            <Component />
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;

