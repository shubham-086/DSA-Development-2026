import { people } from "../data";
import { getImageUrl } from "../util";

export default function List() {
  const chemist = people.filter((person) => person.profession === "chemist");
  return (
    <div>
      <ul className="list">
        {chemist.map((person) => (
          <li key={person.id} className="list-items">
            <img src={getImageUrl(person)} alt={person.name} className="avatar" />
            <p>
              <b>{person.name}:</b>
              {" " + person.profession + " "}
              Known for {person.accomplishment}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
