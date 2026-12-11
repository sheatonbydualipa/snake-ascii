const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowUp' && direction.y === 0) {
    prochaineDirection = { x: 0, y: -1 };
  }
  if (e.key === 'ArrowDown' && direction.y === 0) {
    prochaineDirection = { x: 0, y: 1 };
  }
  if (e.key === 'ArrowLeft' && direction.x === 0) {
    prochaineDirection = { x: -1, y: 0 };
  }
  if (e.key === 'ArrowRight' && direction.x === 0) {
    prochaineDirection = { x: 1, y: 0 };
  }

  if (e.key.startsWith('Arrow')) {
    e.preventDefault();
  }
});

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

let pomme;
let score = 0;

let direction = { x: 1, y: 0 };
let prochaineDirection = direction;
let vitesse = 150;      
let dernierPas = 0; 

// ---------- L'ÉTAT DU JEU ----------
// TODO étape 1 : le serpent
// TODO étape 2 : la direction
// TODO étape 4 : la pomme

function estSurLeSerpent(x, y) {
  return serpent.some(p => p.x === x && p.y === y);
}

function placerPomme() {
  do {
    pomme = {
      x: 1 + Math.floor(Math.random() * (COLONNES - 2)),
      y: 1 + Math.floor(Math.random() * (LIGNES - 2)),
    };
  } while (estSurLeSerpent(pomme.x, pomme.y));
}

function avancer() {
  direction = prochaineDirection;
  const tete = serpent[0];
  const nouvelleTete = { x: tete.x + direction.x, y: tete.y + direction.y };

  serpent.unshift(nouvelleTete);  
  if(tete.x===pomme.x && tete.y===pomme.y){
    placerPomme();
    score++;
    afficherScore();
  }else{
    serpent.pop();
  }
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



  if (pomme.x === x && pomme.y === y) {
    return ['*', '#f87171'];
  }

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

function afficherScore() {
  document.getElementById('score').textContent = 'Score : ' + score;
}


function boucle(temps) {
  if (temps - dernierPas > vitesse) {
    avancer();
    dernierPas = temps;
  }
  dessiner();
  requestAnimationFrame(boucle);
}
placerPomme();
requestAnimationFrame(boucle);
