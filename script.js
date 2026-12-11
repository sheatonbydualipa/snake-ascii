const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const TAILLE = 20;      // taille d'une case en pixels
const COLONNES = 30;    // largeur du terrain (en cases)
const LIGNES = 20;      // hauteur du terrain (en cases)

canvas.width = COLONNES * TAILLE;
canvas.height = LIGNES * TAILLE;

// ---------- L'ÉTAT DU JEU ----------
// TODO étape 1 : le serpent
// TODO étape 2 : la direction
// TODO étape 4 : la pomme


// ---------- QUE DESSINER DANS LA CASE (x, y) ? ----------
// Renvoie [caractère, couleur], comme dans la scène de la mer.
function caractere(x, y) {
  // les murs
  if (x === 0 || y === 0 || x === COLONNES - 1 || y === LIGNES - 1) {
    return ['#', '#4a5568'];
  }

  // TODO étape 1 : la tête et le corps du serpent
  // TODO étape 4 : la pomme

  // le sol
  return ['.', '#1f2937'];
}


// ---------- DESSINER TOUT LE TERRAIN ----------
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


// ---------- LA BOUCLE DU JEU ----------
function boucle(temps) {
  // TODO étape 2 : faire avancer le serpent à intervalle régulier
  dessiner();
  requestAnimationFrame(boucle);
}
requestAnimationFrame(boucle);
