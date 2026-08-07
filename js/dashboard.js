/* ============================================
   GOVERNX - Dashboard JavaScript
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initDashboard();
});

/* ============================================
   Dashboard Initialization
   ============================================ */
function initDashboard() {
  initSidebar();
  initCharts();
  initComplianceProgress();
  initReportDownload();
  initDashboardThemeToggle();
  initCyberEffects();
}

/* ============================================
   Sidebar Toggle
   ============================================ */
function initSidebar() {
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.querySelector('.dashboard-sidebar');
  
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Close sidebar on nav link click (mobile)
  document.querySelectorAll('.sidebar-menu .menu-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 991) {
        sidebar.classList.remove('open');
      }
    });
  });
}

/* ============================================
   Chart.js Charts
   ============================================ */
function initCharts() {
  // Check if Chart.js is loaded
  if (typeof Chart === 'undefined') return;

  // Global Chart.js defaults
  Chart.defaults.color = '#6b7280';
  Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

  // Update chart colors based on theme
  document.addEventListener('themeChanged', (e) => {
    const isLight = e.detail.theme === 'light';
    Chart.defaults.color = isLight ? '#4b5563' : '#6b7280';
    Chart.defaults.borderColor = isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    
    // Re-render all charts
    Object.values(Chart.instances || {}).forEach(chart => {
      if (chart) {
        chart.update();
      }
    });
  });

  // Initialize each chart
  initCompliancePieChart();
  initVulnerabilityBarChart();
  initSecurityTrendLineChart();
  initRiskAreaChart();
}

/* ============================================
   Compliance Score - Pie Chart
   ============================================ */
function initCompliancePieChart() {
  const canvas = document.getElementById('compliance-pie-chart');
  if (!canvas) return;

  new Chart(canvas.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: ['Compliant', 'Non-Compliant', 'Under Review'],
      datasets: [{
        data: [72, 18, 10],
        backgroundColor: [
          '#10b981',
          '#ef4444',
          '#f59e0b'
        ],
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 2,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = Math.round((context.parsed / total) * 100);
              return ` ${context.label}: ${context.parsed}% (${percentage}%)`;
            }
          }
        }
      },
      cutout: '65%'
    }
  });
}

/* ============================================
   Vulnerability Analysis - Bar Chart
   ============================================ */
function initVulnerabilityBarChart() {
  const canvas = document.getElementById('vulnerability-bar-chart');
  if (!canvas) return;

  new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Critical', 'High', 'Medium', 'Low', 'Info'],
      datasets: [{
        label: 'Vulnerabilities',
        data: [5, 12, 28, 45, 63],
        backgroundColor: [
          '#ef4444',
          '#f59e0b',
          '#fbbf24',
          '#3b82f6',
          '#10b981'
        ],
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: (context) => ` ${context.parsed.y} findings`
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(255, 255, 255, 0.05)'
          }
        }
      }
    }
  });
}

/* ============================================
   Security Trend - Line Chart
   ============================================ */
function initSecurityTrendLineChart() {
  const canvas = document.getElementById('security-trend-line-chart');
  if (!canvas) return;

  new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'Security Incidents',
          data: [12, 19, 15, 25, 22, 18, 14, 20, 16, 10, 8, 6],
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#ef4444',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Resolved Issues',
          data: [8, 10, 12, 20, 18, 16, 15, 18, 14, 11, 8, 6],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#10b981',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          callbacks: {
            label: (context) => ` ${context.dataset.label}: ${context.parsed.y}`
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(255, 255, 255, 0.05)'
          }
        }
      }
    }
  });
}

/* ============================================
   Risk Assessment - Area Chart
   ============================================ */
function initRiskAreaChart() {
  const canvas = document.getElementById('risk-area-chart');
  if (!canvas) return;

  // Generate gradient for area fill
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 300);
  gradient.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
  gradient.addColorStop(1, 'rgba(0, 212, 255, 0.01)');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
      datasets: [{
        label: 'Risk Score',
        data: [85, 78, 72, 65, 58, 45, 35, 28],
        borderColor: '#00d4ff',
        backgroundColor: gradient,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#00d4ff',
        pointBorderColor: '#00d4ff',
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: (context) => ` Risk Score: ${context.parsed.y}%`
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          }
        },
        y: {
          beginAtZero: false,
          min: 0,
          max: 100,
          grid: {
            color: 'rgba(255, 255, 255, 0.05)'
          }
        }
      }
    }
  });
}

/* ============================================
   Compliance Progress Animation
   ============================================ */
function initComplianceProgress() {
  const progressBars = document.querySelectorAll('.compliance-progress .progress-bar');

  if (progressBars.length === 0) return;

  // Create IntersectionObserver for scroll-triggered animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        const width = progressBar.getAttribute('data-width') || '0';
        
        // Animate width after slight delay
        setTimeout(() => {
          progressBar.style.width = width + '%';
        }, 200);

        observer.unobserve(progressBar);
      }
    });
  }, {
    threshold: 0.5
  });

  progressBars.forEach(bar => observer.observe(bar));
}

/* ============================================
   Report Download
   ============================================ */
function initReportDownload() {
  const downloadBtn = document.querySelector('.btn-report, #download-report');
  const formatSelect = document.getElementById('report-format');
  
  if (!downloadBtn) return;

  if (formatSelect) {
    formatSelect.addEventListener('change', () => {
      downloadBtn.dataset.format = formatSelect.value;
    });
  }

  downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Report...';
    downloadBtn.disabled = true;

    const format = formatSelect ? formatSelect.value : 'csv';
    const url = `/download-report?format=${format}`;

    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Failed to generate report');
        const contentType = response.headers.get('content-type') || (format === 'json' ? 'application/json' : 'text/csv');
        return response.blob().then(blob => ({ blob, contentType }));
      })
      .then(({ blob, contentType }) => {
        const extension = format === 'json' ? 'json' : 'csv';
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        const filename = `governx-security-report-${timestamp}.${extension}`;
        
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);

        showToast('success', 'Report downloaded successfully!');
      })
      .catch(err => {
        showToast('error', 'Failed to download report. Please try again.');
        console.error(err);
      })
      .finally(() => {
        downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download Report';
        downloadBtn.disabled = false;
      });
  });
}

/* ============================================
   Toast Notification
   ============================================ */
function showToast(type, message) {
  const toast = document.createElement('div');
  toast.className = 'toast-show';
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    color: white;
    font-weight: 500;
    z-index: 10000;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    animation: slideInLeft 0.3s ease;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ============================================
   Dashboard Theme Toggle
   ============================================ */
function initDashboardThemeToggle() {
  const themeToggle = document.querySelector('.dashboard-theme-toggle');
  
  if (themeToggle) {
    // The actual toggle logic is in theme.js
    // This just ensures the icon is set based on current state
    themeToggle.addEventListener('click', () => {
      setTimeout(() => {
        const isLight = document.body.getAttribute('data-theme') === 'light';
        themeToggle.innerHTML = `<i class="fas fa-${isLight ? 'moon' : 'sun'}"></i>`;
      }, 50);
    });
  }
}

/* ============================================
   Dashboard Filter Buttons
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Add event listeners to chart filter buttons
  document.querySelectorAll('.chart-actions .btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active state
      const parent = btn.closest('.chart-actions');
      parent.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Simulate data refresh
      const chartContainer = btn.closest('.chart-card').querySelector('.chart-container');
      if (chartContainer) {
        const canvas = chartContainer.querySelector('canvas');
        if (canvas && typeof Chart !== 'undefined') {
          const chart = Chart.getChart(canvas);
          if (chart) {
            // Add animation effect
            chart.data.datasets.forEach(dataset => {
              dataset.data = dataset.data.map(value => {
                const factor = parseFloat(btn.dataset.factor || '1');
                return Math.round(value * factor);
              });
            });
            chart.update();
          }
        }
      }
    });
  });
});

/* ============================================
   Cyber Effects
   ============================================ */
function initCyberEffects() {
  const scanBeams = document.querySelectorAll('.scan-beam');
  if (scanBeams.length === 0) {
    const dashboardMain = document.querySelector('.dashboard-main');
    if (dashboardMain) {
      const beam = document.createElement('div');
      beam.className = 'scan-beam';
      dashboardMain.appendChild(beam);
    }
  }
}