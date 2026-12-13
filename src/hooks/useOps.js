// Charge l'état depuis le serveur et fournit dispatch(op).
import { useEffect, useState } from "react";
import { applyOp, createInitialState } from "../core/ops.js";

export function useOps() {
  const [state, setState] = useState(createInitialState);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Chargement des suspects
  useEffect(() => {
    let cancelled = false;
    fetch("/api/state")
      .then((response) => {
        if (!response.ok) throw new Error("Impossible de charger les suspects");
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setState(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // « Envoyer cette op » : d'abord au serveur, puis, s'il l'accepte, à l'état local de React.
  async function dispatch(op) {
    console.log("op", op);
    setError("");
    try {
      const response = await fetch("/api/ops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(op),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error);
        return false;
      }

      setState((current) => {
        const next = structuredClone(current);
        applyOp(next, op);
        return next;
      });
      return true;
    } catch {
      setError("Serveur injoignable");
      return false;
    }
  }

  return { state, loading, error, dispatch };
}
