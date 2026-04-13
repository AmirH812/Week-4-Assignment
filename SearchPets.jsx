import { useState } from "react";
import pets from "./data";

function SearchPets() {
  const [search, setSearch] = useState("");

  const filteredPets = pets.filter((pet) =>
    pet.animal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        Search your favorite pet by animal like dog, cat, or bird
      </h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Type animal (dog, cat, bird...)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="table table-bordered table-striped text-center align-middle">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Specialty</th>
          </tr>
        </thead>
        <tbody>
          {filteredPets.length > 0 ? (
            filteredPets.map((pet) => (
              <tr key={pet.id}>
                <td>
                  <img
                    src={pet.image}
                    alt={pet.name}
                    style={{ width: "90px", height: "90px", objectFit: "cover" }}
                  />
                </td>
                <td>{pet.name}</td>
                <td>{pet.specialty}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No animals found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SearchPets;