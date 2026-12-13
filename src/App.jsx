// Wanted Tracker – le composant App ne fait qu'assembler les morceaux.

import { useOps } from "./hooks/useOps.js";
import AddSuspect from "./components/AddSuspect.jsx";
import SuspectList from "./components/SuspectList.jsx";
import "./App.css";

export default function App() {
  const { state, loading, error, dispatch } = useOps();

  const handleAdd = async (name) => {
    return dispatch({
      type: "suspect.add",
      payload: { id: crypto.randomUUID(), name },
    });
  };

  const handleAmnesty = () => dispatch({ type: "suspects.amnesty" });

  return (
    <main className="app">
      <h1>Wanted Tracker – Leonida</h1>

      <AddSuspect onAdd={handleAdd} />
      <button onClick={handleAmnesty}>Amnistie générale</button>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Chargement…</p>
      ) : (
        <SuspectList suspects={state.suspects} dispatch={dispatch} />
      )}
    </main>
  );
}
