import { Stars } from './Stars';

// Chaque bouton envoie une op.
export default function SuspectRow({ suspect, dispatch }) {
  const payload = { id: suspect.id };

  const handleRemoveStar = () =>
    dispatch({ type: 'suspect.removeStar', payload });
  const handleAddStar = () => dispatch({ type: 'suspect.addStar', payload });
  const handleRemove = () => dispatch({ type: 'suspect.remove', payload });

  return (
    <li className="row">
      <span className="name">{suspect.name}</span>
      <Stars count={suspect.stars} />
      <button onClick={handleRemoveStar} disabled={false}>
        −1 ★
      </button>
      <button onClick={handleAddStar} disabled={false}>
        +1 ★
      </button>
      <button className="danger" onClick={handleRemove}>
        Supprimer
      </button>
    </li>
  );
}
