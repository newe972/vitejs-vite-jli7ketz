import SuspectRow from './SuspectRow.jsx';

export default function SuspectList({ suspects, dispatch }) {
  return (
    <>
      {suspects.length && (
        <ul className="list">
          {suspects.map((s) => (
            <SuspectRow key={s.id} suspect={s} dispatch={dispatch} />
          ))}
        </ul>
      )}
    </>
  );
}
