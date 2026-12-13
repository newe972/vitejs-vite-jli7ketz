// Leonida API – le serveur reçoit des ops et les applique avec le MÊME applyOp que le client.
import express from 'express';
import { applyOp, OpError } from '../src/core/ops.js';

const app = express();
app.use(express.json());

// État de l'application, en mémoire : il revient à l'état initial à chaque redémarrage.
const state = {
  suspects: [
    { id: 's1', name: 'Lucia', stars: 2 },
    { id: 's2', name: 'Jason', stars: 1 },
    { id: 's3', name: 'Nina Ortega', stars: 4 },
    { id: 's4', name: 'Maxi Flores', stars: 0 },
  ],
};

// Lire l'état complet
app.get('/api/state', (req, res) => {
  res.json(state);
});

// Appliquer une op : { type: "suspect.addStar", payload: { id: "s2" } }
app.post('/api/ops', (req, res) => {
  const op = req.body;
  console.log('op', op);

  try {
    applyOp(state, op);
    res.json({ ok: true });
  } catch (err) {
    if (err instanceof OpError) {
      return res.status(err.status).json({ error: err.message });
    }
    throw err;
  }
});

app.listen(3000, () => console.log('Leonida API sur http://localhost:3000'));
