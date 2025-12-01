const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];

function AnimalFilter() {
  const filteredAnimals = animals.filter((animal) =>
    animal.startsWith("E")
  );

  return (
    <ul className="stacked-list">
      {filteredAnimals.map((animal) => (
        <li key={animal}>{animal}</li>
      ))}
    </ul>
  );
}

export default AnimalFilter;

