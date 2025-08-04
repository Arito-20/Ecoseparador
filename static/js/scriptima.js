document.addEventListener("DOMContentLoaded", function () {
  const categories = document.querySelectorAll(".category");
  const detailsContainer = document.getElementById("detailsContainer");
  const categoryTitle = document.getElementById("categoryTitle");
  const wasteList = document.getElementById("wasteList");
  const backBtn = document.getElementById("backBtn");

  const MAX_IMAGES = 400;

  categories.forEach((category) => {
    category.addEventListener("click", () => {
      const selected = category.getAttribute("data-category");
      categoryTitle.textContent = `Categoría: ${capitalize(selected)}`;
      wasteList.innerHTML = "";

      const folderPath = `../CSS/cssfront/${selected}/`;

      for (let i = 1; i <= MAX_IMAGES; i++) {
        const padded = String(i).padStart(3, "0");
        const img = document.createElement("img");
        img.src = `${folderPath}${selected}_${padded}.jpg`;
        img.alt = `${selected} ${i}`;
        img.classList.add("waste-item");

        // Si la imagen no existe, no se muestra
        img.onerror = function () {
          this.remove();
        };

        wasteList.appendChild(img);
      }

      detailsContainer.style.display = "block";
      document.getElementById("categoryContainer").style.display = "none";
    });

// --- MÉTRICAS DEL MODELO: GRÁFICO DE BARRAS ---
window.addEventListener('DOMContentLoaded', function() {
  const chartCanvas = document.getElementById('metricsBarChart');
  if (chartCanvas) {
    // Obtener métricas desde variables globales inyectadas por Jinja
    const accuracy = parseFloat(document.getElementById('accuracyMetric')?.textContent) || null;
    const f1 = parseFloat(document.getElementById('f1Metric')?.textContent) || null;
    const precision = parseFloat(document.getElementById('precisionMetric')?.textContent) || null;
    const recall = parseFloat(document.getElementById('recallMetric')?.textContent) || null;
    if (accuracy && f1 && precision && recall && window.Chart) {
      new Chart(chartCanvas, {
        type: 'bar',
        data: {
          labels: ['Accuracy', 'F1 Score', 'Precisión', 'Recall'],
          datasets: [{
            label: 'Valor',
            data: [accuracy, f1, precision, recall],
            backgroundColor: [
              '#4caf50', '#2196f3', '#ff9800', '#e91e63'
            ],
            borderRadius: 6
          }]
        },
        options: {
          responsive: false,
          plugins: {
            legend: { display: false },
            title: { display: false }
          },
          animation: {
            duration: 1800,
            easing: 'easeOutElastic',
            animateScale: true,
            animateRotate: false,
            onProgress: function(animation) {
              // For future custom animation logic if needed
            }
          },
          scales: {
            y: {
              min: 0,
              max: 1,
              ticks: {
                callback: function(value) { return (value * 100) + '%'; }
              }
            }
          }
        }
      });
    }
  }
});
  });

  backBtn.addEventListener("click", () => {
    detailsContainer.style.display = "none";
    document.getElementById("categoryContainer").style.display = "block";
  });

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
});
