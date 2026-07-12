class MutationSystem {
  showChoice(player, ui, onComplete) {
    const picks = MathUtils.sample(MUTATIONS, 3);
    ui.overlay.style.display = 'flex';
    ui.content.innerHTML = `
      <h1>MUTACION</h1>
      <div class="subtitle">ELIGE UNA MEJORA</div>
      <div class="char-select-container" id="mutation-list"></div>
    `;
    const list = document.getElementById('mutation-list');
    picks.forEach((m) => {
      const b = document.createElement('button');
      b.className = 'btn-char';
      const catColor = MUTATION_CATEGORIES[m.category]?.color || '#c9aa7e';
      b.innerHTML = `<h3>${m.name}</h3><small>${m.desc}</small><span class="mutation-category" style="color:${catColor}">${MUTATION_CATEGORIES[m.category]?.name || ''}</span>`;
      b.onclick = () => {
        m.apply(player);
        ui.overlay.style.display = 'none';
        if (onComplete) onComplete();
      };
      list.appendChild(b);
    });
  }
}
