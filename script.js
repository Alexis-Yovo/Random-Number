function generateRandomNumber() {
  const min = 1;
  const max = 50;
  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

  const display = document.getElementById('randomNumber');

  // Ajouter l'animation de pulse
  display.classList.add('pulse');

  // Mettre à jour le nombre affiché
  display.textContent = randomNumber;

  // Retirer la classe d'animation après son exécution
  setTimeout(() => {
    display.classList.remove('pulse');
  }, 600);
}