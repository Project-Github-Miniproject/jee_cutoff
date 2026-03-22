import { useFavorites } from "../context/FavoritesContext";

export default function CollegeCard({ college, category, rank }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const cutoffKey = category === "obc" ? "obc_cutoff" : "general_cutoff";
  const fav = isFavorite(college.college);

  return (
    <div className="college-card fade-in">
      <div className="card-header">
        <h3>{college.college}</h3>

        <button
          className="fav-btn"
          onClick={() => toggleFavorite(college.college)}
          title={fav ? "Remove from favorites" : "Add to favorites"}
        >
          {fav ? "★" : "☆"}
        </button>
      </div>

      <div className="card-meta">
        <span className="badge badge-city">{college.city}</span>
        <span className="badge badge-type">{college.type}</span>
      </div>

      <table className="branch-table">
        <thead>
          <tr>
            <th>Branch</th>
            <th>General</th>
            <th>OBC</th>
            {rank ? <th>Status</th> : null}
          </tr>
        </thead>

        <tbody>
          {college.branches &&
            college.branches.map((b) => {
              const eligible = rank ? rank <= b[cutoffKey] : null;

              return (
                <tr key={b.name}>
                  <td>{b.name}</td>

                  <td className="cutoff-val cutoff-gen">
                    {b.general_cutoff.toLocaleString()}
                  </td>

                  <td className="cutoff-val cutoff-obc">
                    {b.obc_cutoff.toLocaleString()}
                  </td>

                  {rank ? (
                    <td>
                      <span
                        className={`eligible-tag ${
                          eligible ? "eligible-yes" : "eligible-no"
                        }`}
                      >
                        {eligible ? "✓ Eligible" : "✗ No"}
                      </span>
                    </td>
                  ) : null}
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}
