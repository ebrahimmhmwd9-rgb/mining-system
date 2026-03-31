// Timeline hover effect
const items = document.querySelectorAll('.timeline-item');
items.forEach(item => {
  item.addEventListener('mouseover', () => {
    item.style.backgroundColor = '#ECF0F1';
  });
  item.addEventListener('mouseout', () => {
    item.style.backgroundColor = 'transparent';
  });
});

// Chart.js Example (Evaluation Page)
const ctx = document.getElementById('timeChart')?.getContext('2d');
if(ctx) {
  const timeChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['النظام التقليدي', 'النظام الرقمي'],
      datasets: [{
        label: 'المدة بالأسابيع',
        data: [48, 1],
        backgroundColor: ['#E74C3C', '#2ECC71']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// Leaflet.js Map (Recommendations Page)
if(document.getElementById('map')) {
  const map = L.map('map').setView([31.963158, 35.930359], 6); // الأردن كمثال
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);
  L.marker([31.963158, 35.930359]).addTo(map)
    .bindPopup('منطقة مسموح بها للتعدين')
    .openPopup();
}