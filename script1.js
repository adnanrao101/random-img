function getRandomSeed(){
      return Math.floor(Math.random() * 1000000);
    }

    function picsumUrl(seed, width = 900, height = 520){
      return `https://picsum.photos/seed/${seed}/${width}/${height}`;
    }

    document.addEventListener('DOMContentLoaded', () => {
      const img = document.getElementById('randomImage');
      const newBtn = document.getElementById('newBtn');

      const seed = getRandomSeed();
      img.src = picsumUrl(seed);

      newBtn.addEventListener('click', () => {
        const newSeed = getRandomSeed();
        img.src = picsumUrl(newSeed);
      });
    });