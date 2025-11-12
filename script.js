function uniqueSeed(i){
      return Date.now().toString(36) + "-" + Math.floor(Math.random()*100000) + "-" + i;
    }

    const grid = document.getElementById('grid');
    const btn = document.getElementById('generateBtn');
    const countInput = document.getElementById('count');
    const widthInput = document.getElementById('width');
    const heightInput = document.getElementById('height');
    const grayscaleSelect = document.getElementById('grayscale');

    btn.addEventListener('click', generateHandler);
    // Allow enter key in inputs to generate quickly
    [countInput, widthInput, heightInput].forEach(i => {
      i.addEventListener('keyup', (e) => { if (e.key === 'Enter') generateHandler(); });
    });

    // initial generate on page load
    window.addEventListener('load', () => {
      generateImages();
    });

    function generateHandler(){
      // basic validation
      const count = Math.min(50, Math.max(1, parseInt(countInput.value) || 1));
      countInput.value = count;
      generateImages();
    }

    function generateImages(){
      const count = parseInt(countInput.value) || 6;
      const w = parseInt(widthInput.value) || 400;
      const h = parseInt(heightInput.value) || 300;
      const mode = grayscaleSelect.value; // 'none' or 'grayscale'

      // clear grid
      grid.innerHTML = '';
      // create placeholders with loader
      for (let i = 0; i < count; i++){
        const card = document.createElement('div');
        card.className = 'card';
        const loader = document.createElement('div');
        loader.className = 'loader';
        card.appendChild(loader);
        grid.appendChild(card);

        // create image and load asynchronously
        const img = new Image();
        img.decoding = 'async';
        img.alt = 'Random image';
        img.width = w;
        img.height = h;

        // picsum.photos seed URL
        const seed = encodeURIComponent(uniqueSeed(i));
        // build url; using /seed/{seed}/{w}/{h}
        let url = `https://picsum.photos/seed/${seed}/${w}/${h}`;
        if (mode === 'grayscale') url += '?grayscale';

        // attach success/failure handlers
        img.onload = () => {
          // remove loader and insert image
          card.innerHTML = '';
          card.appendChild(img);
          const meta = document.createElement('div');
          meta.className = 'meta';
          meta.textContent = `${w}×${h} • seed ${seed.slice(0,6)}`;
          card.appendChild(meta);
        };
        img.onerror = () => {
          card.innerHTML = '';
          const err = document.createElement('div');
          err.style.padding = '14px';
          err.style.color = '#fef2f2';
          err.style.textAlign = 'center';
          err.textContent = 'Failed to load';
          card.appendChild(err);
        };

        // start the network request
        img.src = url;
      }
    }