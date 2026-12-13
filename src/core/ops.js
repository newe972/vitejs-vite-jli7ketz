// src/core/ops.js
// ⚠️ Pas de React ici. JavaScript pur uniquement.
// Ce fichier est partagé : le serveur ET le client appliquent les ops avec la même fonction.

// Erreur d'op : porte le statut HTTP que le serveur renverra (400, 404).
export class OpError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export function createInitialState() {
  return { suspects: [] };
}

function findSuspect(state, id) {
  const suspect = state.suspects.find((s) => s.id === id);
  if (!suspect) throw new OpError("Suspect introuvable", 404);
  return suspect;
}

// Applique une op à l'état (modifie l'objet reçu).
// Règle : on vérifie TOUT avant de modifier, pour ne jamais laisser un état à moitié changé.
export function applyOp(state, op) {
  switch (op?.type) {
    case "suspect.add": {
      const id = op.payload?.id;
      const name =
        typeof op.payload?.name === "string" ? op.payload.name.trim() : "";
      if (typeof id !== "string" || id === "")
        throw new OpError("Identifiant manquant");
      if (!name) throw new OpError("Le nom est obligatoire");
      state.suspects.push({ id, name, stars: 0 });
      return;
    }
    case "suspect.remove": {
      const suspect = findSuspect(state, op.payload?.id);
      state.suspects = state.suspects.filter((s) => s.id !== suspect.id);
      return;
    }
    case "suspect.addStar": {
      const suspect = findSuspect(state, op.payload?.id);
      if (suspect.stars >= 5) throw new OpError("Niveau maximum atteint");
      suspect.stars += 1;
      return;
    }

    case "suspect.removeStar": {
      const suspect = findSuspect(state, op.payload?.id);
      if (suspect.stars <= 0)
        throw new OpError("Le suspect n'a déjà plus d'étoile");
      suspect.stars -= 1;
      return;
    }
    case "suspects.amnesty": {
      for (const s of state.suspects) s.stars = 0;
      return;
    }
    default:
      throw new OpError(`Opération inconnue : ${op?.type}`);
  }
}
