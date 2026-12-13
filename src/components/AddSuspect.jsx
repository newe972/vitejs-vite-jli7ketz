import { useState } from "react";

// Le texte tapé est un état de l'INTERFACE : il reste ici, ce n'est pas une op.
export default function AddSuspect({ onAdd }) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false); // A utiliser pour controller contre un multiplel enregistrements des cliques rapides

  async function handleSubmit() {
    if (saving) return;
    setSaving(true);
    try {
      const ok = await onAdd(name);
      if (ok) setName("");
    } finally {
      setSaving(false); // même si ça échoue, on débloque
    }
  }

  return (
    <div className="form">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nom du nouveau suspect"
      />
      <button disabled={saving} onClick={handleSubmit}>
        Ajouter
      </button>
    </div>
  );
}
