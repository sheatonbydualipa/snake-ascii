const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const TAILLE = 20;      // taille d'une case en pixels
const COLONNES = 30;    // largeur du terrain (en cases)
const LIGNES = 20;      // hauteur du terrain (en cases)

canvas.width = COLONNES * TAILLE;
canvas.height = LIGNES * TAILLE;

let serpent = [
  { x: 10, y: 10 },  // la tête
  { x: 9, y: 10 },
  { x: 8, y: 10 },   // le bout de la queue
];


// ---------- L'ÉTAT DU JEU ----------
// TODO étape 1 : le serpent
// TODO étape 2 : la direction
// TODO étape 4 : la pomme

function estSurLeSerpent(x, y) {
  return serpent.some(p => p.x === x && p.y === y);
}

// Renvoie [caractère, couleur].
function caractere(x, y) {
  // les murs
  if (x === 0 || y === 0 || x === COLONNES - 1 || y === LIGNES - 1) {
    return ['#', '#4a5568'];
  }

  // TODO étape 1 : la tête et le corps du serpent
  if (serpent[0].x === x && serpent[0].y === y) {
    return ['@', '#4ade80'];
  }
  if (estSurLeSerpent(x, y)) {
    return ['o', '#22c55e'];
  }


  // TODO étape 4 : la pomme

  // le sol
  return ['.', '#1f2937'];
}


function dessiner() {
  ctx.fillStyle = '#0b0f14';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = 'bold ' + TAILLE + 'px monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';   // le caractère est centré dans sa case

  for (let y = 0; y < LIGNES; y++) {
    for (let x = 0; x < COLONNES; x++) {
      const [ch, couleur] = caractere(x, y);
      ctx.fillStyle = couleur;
      ctx.fillText(ch, x * TAILLE + TAILLE / 2, y * TAILLE + TAILLE / 2);
    }
  }
}


function boucle(temps) {
  // TODO étape 2 : faire avancer le serpent à intervalle régulier
  dessiner();
  requestAnimationFrame(boucle);
}
requestAnimationFrame(boucle);
