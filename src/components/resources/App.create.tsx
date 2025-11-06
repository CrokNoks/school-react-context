import React from 'react'
import { useDataProvider } from '../../hooks/useDataProvider';
import { useIsDataUpdated } from '../../hooks/useIsDataUpdated';

export function CreateApp() {
  const dataProvider = useDataProvider();
  const {setIsDataUpdated} = useIsDataUpdated();
  const [name, setName] = React.useState("");
  const [publishedAt, setPublishedAt] = React.useState("");
  const [author, setAuthor] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await dataProvider.create("apps", {
        data: { name, publishedAt, author },
      });
      setIsDataUpdated(true);
      alert("L'app a été créée avec succès !");

      setName("");
      setPublishedAt("");
      setAuthor("");
    } catch (err: any) {
      setError(err.message || "Erreur lors de la création.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Nom:
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Date de publication:
          <input
            type="date"
            value={publishedAt}
            onChange={e => setPublishedAt(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Auteur:
          <input
            type="text"
            value={author}
            onChange={e => setAuthor(e.target.value)}
            required
          />
        </label>
      </div>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <button type="submit" disabled={loading}>
        {loading ? "Création..." : "Créer l'app"}
      </button>
    </form>
  );
}