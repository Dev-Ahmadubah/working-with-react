const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

function BookList() {
  return (
    <ol className="numbered-list">
      {books.map((book, index) => (
        <li key={book}>
          <span className="number">{index + 1}</span>
          <span>{book}</span>
        </li>
      ))}
    </ol>
  );
}

export default BookList;

