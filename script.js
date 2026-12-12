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

  if (e.key === ' ' && perdu) {
    nouvellePartie();
  }
  if (e.key === ' ') {
    e.preventDefault();
  }
});

const TAILLE = 20;      // taille d'une case en pixels
const COLONNES = 30;    // largeur du terrain (en cases)
const LIGNES = 20;      // hauteur du terrain (en cases)

canvas.width = COLONNES * TAILLE;
canvas.height = LIGNES * TAILLE;

let serpent, direction, prochaineDirection, pomme, score, perdu;
let vitesse = 150;
let dernierPas = 0;

function nouvellePartie() {
  serpent = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  prochaineDirection = direction;
  score = 0;
  perdu = false;
  placerPomme();  
  afficherScore();
}
 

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

  if(nouvelleTete.x ===0 || nouvelleTete.y === 0 || nouvelleTete.x === COLONNES-1 || nouvelleTete.y === LIGNES-1){
    perdu=true;
    return;
  }
  if(estSurLeSerpent(nouvelleTete.x, nouvelleTete.y)){
    perdu=true;
    return;
  }

  serpent.unshift(nouvelleTete);  
  if(nouvelleTete.x===pomme.x && nouvelleTete.y===pomme.y){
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

  if (perdu) {
    ctx.fillStyle = 'rgba(11, 15, 20, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f87171';
    ctx.font = 'bold 48px monospace';
    ctx.fillText('PERDU', canvas.width / 2, canvas.height / 2);
  }
}

function afficherScore() {
  document.getElementById('score').textContent = 'Score : ' + score;
}


function boucle(temps) {
  if (!perdu && temps - dernierPas > vitesse) {
    avancer();
    dernierPas = temps;
  }
  dessiner();
  requestAnimationFrame(boucle);
}

nouvellePartie();
requestAnimationFrame(boucle);
