

  
  document.addEventListener('DOMContentLoaded', () => {
    const categoryContainer = document.getElementById('categoryContainer');
    const detailsContainer = document.getElementById('detailsContainer');
    const categoryTitle = document.getElementById('categoryTitle');
    const wasteList = document.getElementById('wasteList');
    const backBtn = document.getElementById('backBtn');
  
    document.querySelectorAll('.category').forEach(category => {
      category.addEventListener('click', () => {
        const tipo = category.dataset.category;
        const datos = wasteData[tipo];
        const titulo = category.querySelector('h3').textContent;
  
        categoryTitle.textContent = `Elementos de ${titulo}`;
        wasteList.innerHTML = '';
  
        datos.forEach(item => {
          const div = document.createElement('div');
          div.className = 'waste-item';
          div.textContent = item;
          wasteList.appendChild(div);
        });
  
        categoryContainer.style.display = 'none';
        detailsContainer.style.display = 'block';
      });
    });
  
    backBtn.addEventListener('click', () => {
      categoryContainer.style.display = 'block';
      detailsContainer.style.display = 'none';
    });
  });

  
  