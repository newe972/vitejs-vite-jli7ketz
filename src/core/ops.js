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
  if (!suspect) throw new OpError('Suspect introuvable', 404);
  return suspect;
}

// Applique une op à l'état (modifie l'objet reçu).
// Règle : on vérifie TOUT avant de modifier, pour ne jamais laisser un état à moitié changé.
export function applyOp(state, op) {
  switch (op?.type) {
    case 'suspect.add': {
      const id = op.payload?.id;
      const name =
        typeof op.payload?.name === 'string' ? op.payload.name.trim() : '';
      if (typeof id !== 'string' || id === '')
        throw new OpError('Identifiant manquant');
      if (!name) throw new OpError('Le nom est obligatoire');
      state.suspects.push({ id, name, stars: 0 });
      return;
    }
    case 'suspect.remove': {
      const suspect = findSuspect(state, op.payload?.id);
      state.suspects = state.suspects.filter((s) => s.id !== suspect.id);
      return;
    }
    case 'suspect.addStar': {
      const suspect = findSuspect(state, op.payload?.id);
      if (suspect.stars > 5) throw new OpError('Niveau maximum atteint');
      suspect.stars += 1;
      return;
    }
    // TODO (Compléter) : "suspect.removeStar" – inspirez-vous de "suspect.addStar" juste au-dessus
    //   payload : { id }
    //   - suspect introuvable          → erreur 404 « Suspect introuvable »
    //   - le suspect a déjà 0 étoile   → erreur 400 « Le suspect n'a déjà plus d'étoile »
    //   - sinon                        → retirer 1 étoile

    // TODO (Changer 1) : "suspects.amnesty" (voir le sujet)

    default:
      throw new OpError(`Opération inconnue : ${op?.type}`);
  }
}
