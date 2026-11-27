// ============================================================
// 1. DONNÉES DU GRAPHIQUE
// ============================================================

// Liste des années affichées sur l'axe horizontal du graphique.
const chartLabels = [
  "2001–02",
  "2002–03",
  "2003–04",
  "2004–05",
  "2005–06",
  "2006",
  "2007",
  "2008",
  "2009",
  "2010",
  "2011",
  "2012",
  "2013",
  "2014",
  "2015",
  "2015–16",
  "2016–17",
  "2017–18",
  "2018–19",
  "2019–20",
  "2020–21",
  "2021–22",
  "2022–23",
  "2023–24",
  "2024–25",
];

// Montant des dépenses alimentaires réalisées à domicile.
const spendingAtHome = [
  1908.1, 1942.1, 2002.2, 2038.9, 2091.0, 2154.9, 2213.9, 2300.3, 2386.1,
  2450.1, 2491.9, 2598.1, 2662.3, 2627.0, 2592.6, 2598.8, 2655.8, 2754.0,
  2832.0, 2882.9, 3156.0, 2822.8, 2966.5, 3229.7, 3362.5,
];

// Montant des dépenses alimentaires réalisées à l'extérieur.
const spendingEatingOut = [
  705.1, 726.4, 739.3, 779.2, 779.4, 799.7, 796.2, 816.5, 825.8, 853.7, 879.1,
  894.9, 929.3, 941.3, 1000.1, 982.4, 1070.5, 1065.2, 1115.8, 1175.4, 269.5,
  681.0, 775.4, 867.4, 987.4,
];

// ============================================================
// 2. RÉCUPÉRATION DES ÉLÉMENTS HTML
// ============================================================

const chartCanvas = document.getElementById("monGraphique");
const periodFilter = document.getElementById("periodFilter");
const chartTypeButton = document.getElementById("chartTypeButton");
const yearOutput = document.getElementById("yearOutput");
const chartInsight = document.getElementById("chartInsight");
const yearSlider = document.getElementById("yearSlider");
const resetButton = document.getElementById("resetChartButton");

// ============================================================
// 3. FORMATAGE DES VALEURS
// ============================================================

function formatPence(value) {
  return `${Math.round(value).toLocaleString("en-GB")}p`;
}

// ============================================================
// 4. VARIABLES GÉNÉRALES
// ============================================================

let chart = null;
let currentIndexes = chartLabels.map((label, index) => index);
let currentType = "line";

// ============================================================
// 5. AFFICHAGE DES INFORMATIONS D'UNE ANNÉE
// ============================================================

function showYear(index) {
  const home = spendingAtHome[index];
  const eatingOut = spendingEatingOut[index];
  const difference = home - eatingOut;

  yearOutput.textContent = chartLabels[index];

  chartInsight.innerHTML = `
    <span class="insight-eyebrow">YEAR IN FOCUS · ${chartLabels[index]}</span>
    <div class="insight-values">
      <span>
        <i class="insight-dot dot-home"></i>
        <b>${formatPence(home)}</b>
        <small>Food at home</small>
      </span>
      <span>
        <i class="insight-dot dot-out"></i>
        <b>${formatPence(eatingOut)}</b>
        <small>Eating out</small>
      </span>
      <span>
        <i class="insight-dot dot-gap"></i>
        <b>${formatPence(difference)}</b>
        <small>Difference</small>
      </span>
    </div>
  `;
}

// ============================================================
// 6. CRÉATION DU GRAPHIQUE
// ============================================================

if (chartCanvas && window.Chart) {
  // ----------------------------------------------------------
  // 6.1. CRÉATION DES DÉGRADÉS DE COULEURS
  // ----------------------------------------------------------

  const context = chartCanvas.getContext("2d");

  const homeGradient = context.createLinearGradient(0, 0, 0, 390);
  homeGradient.addColorStop(0, "rgba(187, 59, 128, 0.24)");
  homeGradient.addColorStop(1, "rgba(187, 59, 128, 0.01)");

  const outGradient = context.createLinearGradient(0, 0, 0, 390);
  outGradient.addColorStop(0, "rgba(5, 41, 98, 0.18)");
  outGradient.addColorStop(1, "rgba(5, 41, 98, 0.01)");

  // ----------------------------------------------------------
  // 6.2. INITIALISATION DE CHART.JS
  // ----------------------------------------------------------

  chart = new Chart(chartCanvas, {
    type: currentType,

    data: {
      labels: chartLabels,

      datasets: [
        {
          label: "Food and non-alcoholic drinks at home",
          data: spendingAtHome,

          borderColor: "#bb3b80",
          backgroundColor: homeGradient,
          pointBackgroundColor: "#bb3b80",
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 8,
          borderWidth: 3,
          tension: 0.38,
          fill: true,
        },

        {
          label: "Food and non-alcoholic drinks eaten out",
          data: spendingEatingOut,

          borderColor: "#052962",
          backgroundColor: outGradient,
          pointBackgroundColor: "#052962",
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 8,
          borderWidth: 3,
          tension: 0.38,
          fill: true,
        },
      ],
    },

    // --------------------------------------------------------
    // 6.3. OPTIONS GÉNÉRALES DU GRAPHIQUE
    // --------------------------------------------------------

    options: {
      responsive: true,
      maintainAspectRatio: false,

      animation: {
        duration: 900,
        easing: "easeOutQuart",
      },

      interaction: {
        mode: "nearest",
        intersect: true,
      },

      plugins: {
        legend: {
          display: false,
        },

        tooltip: {
          backgroundColor: "#052962",
          padding: 13,
          cornerRadius: 7,
          usePointStyle: true,

          callbacks: {
            label(context) {
              return `${context.dataset.label}: ${formatPence(context.parsed.y)}`;
            },
          },
        },
      },

      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 9,
            color: "#666",
          },
        },

        y: {
          beginAtZero: true,
          border: { display: false },
          grid: { color: "rgba(5, 41, 98, 0.08)" },

          title: {
            display: true,
            text: "Pence per person per week",
            color: "#666",
          },

          ticks: {
            color: "#666",

            callback(value) {
              return `${Number(value).toLocaleString("en-GB")}p`;
            },
          },
        },
      },

      // ------------------------------------------------------
      // ACTION AU CLIC SUR LE GRAPHIQUE
      // ------------------------------------------------------

      onClick(event, elements) {
        if (elements.length === 0) return;

        const clickedIndex = elements[0].index;
        const originalIndex = currentIndexes[clickedIndex];

        yearSlider.value = originalIndex;
        showYear(originalIndex);
      },
    },
  });

  // ==========================================================
  // 7. FILTRAGE DES PÉRIODES
  // ==========================================================

  function updatePeriod() {
    const period = periodFilter.value;

    if (period === "before") {
      currentIndexes = chartLabels
        .map((label, index) => index)
        .filter((index) => index <= 19);
    } else if (period === "pandemic") {
      currentIndexes = chartLabels
        .map((label, index) => index)
        .filter((index) => index >= 20);
    } else {
      currentIndexes = chartLabels.map((label, index) => index);
    }

    chart.data.labels = currentIndexes.map((index) => chartLabels[index]);

    chart.data.datasets[0].data = currentIndexes.map(
      (index) => spendingAtHome[index],
    );

    chart.data.datasets[1].data = currentIndexes.map(
      (index) => spendingEatingOut[index],
    );

    yearSlider.min = currentIndexes[0];
    yearSlider.max = currentIndexes[currentIndexes.length - 1];
    yearSlider.value = currentIndexes[0];

    chart.update();
    showYear(currentIndexes[0]);
  }

  periodFilter.addEventListener("change", updatePeriod);

  // ==========================================================
  // 8. NAVIGATION ENTRE LES ANNÉES AVEC LE CURSEUR
  // ==========================================================

  yearSlider.addEventListener("input", () => {
    const index = Number(yearSlider.value);
    showYear(index);
  });

  // ==========================================================
  // 9. CHANGEMENT DU TYPE DE GRAPHIQUE
  // ==========================================================

  chartTypeButton.addEventListener("click", () => {
    currentType = currentType === "line" ? "bar" : "line";

    chart.config.type = currentType;

    chartTypeButton.innerHTML =
      currentType === "line"
        ? '<span aria-hidden="true">▥</span> Show bars'
        : '<span aria-hidden="true">⌁</span> Show lines';

    chartTypeButton.setAttribute("aria-pressed", String(currentType === "bar"));

    chart.data.datasets.forEach((dataset) => {
      dataset.borderRadius = currentType === "bar" ? 5 : 0;
      dataset.barPercentage = 0.72;
      dataset.categoryPercentage = 0.72;
      dataset.fill = currentType === "line";
    });

    chart.update();
  });

  // ==========================================================
  // 10. AFFICHER OU MASQUER UNE SÉRIE DE DONNÉES
  // ==========================================================

  document.querySelectorAll(".series-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const seriesIndex = Number(button.dataset.series);
      const isVisible = chart.isDatasetVisible(seriesIndex);

      chart.setDatasetVisibility(seriesIndex, !isVisible);

      button.classList.toggle("is-active", !isVisible);
      button.setAttribute("aria-pressed", String(!isVisible));

      chart.update();
    });
  });

  // ==========================================================
  // 11. AFFICHAGE INITIAL
  // ==========================================================

  showYear(0);

  // ==========================================================
  // 12. BOUTON RESET
  // ==========================================================

  function resetChart() {
    // Remettre le filtre sur toutes les années.
    periodFilter.value = "all";

    // Remettre le type de graphique en courbes.
    currentType = "line";
    chart.config.type = "line";

    // Réafficher toutes les années.
    currentIndexes = chartLabels.map((label, index) => index);

    chart.data.labels = chartLabels.slice();

    // Restaurer les données d'origine.
    chart.data.datasets[0].data = spendingAtHome.slice();
    chart.data.datasets[1].data = spendingEatingOut.slice();

    // Restaurer l'apparence d'origine.
    chart.data.datasets.forEach((dataset) => {
      dataset.fill = true;
      dataset.borderWidth = 3;
      dataset.borderRadius = 0;
      dataset.tension = 0.38;
    });

    // Réafficher les deux séries.
    chart.data.datasets.forEach((dataset, index) => {
      chart.setDatasetVisibility(index, true);
    });

    // Réinitialiser les boutons des séries.
    document.querySelectorAll(".series-toggle").forEach((button) => {
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");
    });

    // Réinitialiser le bouton du type de graphique.
    chartTypeButton.innerHTML = '<span aria-hidden="true">▥</span> Show bars';

    chartTypeButton.setAttribute("aria-pressed", "false");

    // Réinitialiser le curseur.
    yearSlider.min = 0;
    yearSlider.max = chartLabels.length - 1;
    yearSlider.value = 0;

    // Effacer les éléments actifs.
    chart.setActiveElements([]);

    // Actualiser le graphique.
    chart.update();

    // Afficher les informations de la première année.
    showYear(0);
  }

  // Activation du bouton Reset.
  resetButton.addEventListener("click", resetChart);
}
