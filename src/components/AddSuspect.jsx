import { useState } from 'react';

// Le texte tapé est un état de l'INTERFACE : il reste ici, ce n'est pas une op.
export default function AddSuspect({ onAdd }) {
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false); // A utiliser pour controller contre un multiplel enregistrements des cliques rapides

  async function handleSubmit() {
    const ok = await onAdd(name);
    if (ok) setName(''); // on ne vide le champ que si le serveur a accepté
  }

  return (
    <div className="form">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nom du nouveau suspect"
      />
      <button disabled={false} onClick={handleSubmit}>
        Ajouter
      </button>
    </div>
  );
}
