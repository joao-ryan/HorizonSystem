// Horizon Navbar Logic
const NAVBAR_HTML_PATH = '/Horizon-frontend/navbar/index.html';
const NAVBAR_CONTAINER_ID = 'navbar-container';

async function loadNavbar() {
  const container = document.getElementById(NAVBAR_CONTAINER_ID);
  if (!container) {
    console.warn('Navbar container not found.');
    return;
  }

  try {
    const response = await fetch(NAVBAR_HTML_PATH);
    if (!response.ok) throw new Error('Failed to load navbar HTML');
    const html = await response.text();
    container.innerHTML = html;

    // Initialize User Data
    updateNavbarUserData();

    // Listen for storage changes (sync across tabs)
    window.addEventListener('storage', (e) => {
      if (['horizon_userName', 'horizon_userRole', 'horizon_userPhoto'].includes(e.key)) {
        updateNavbarUserData();
      }
    });

    // Custom event listener for same-page updates
    window.addEventListener('horizonProfileUpdated', updateNavbarUserData);

  } catch (error) {
    console.error('Error loading navbar:', error);
  }
}

function updateNavbarUserData() {
  const nameEl = document.getElementById('navUserName');
  const roleEl = document.getElementById('navUserRole');
  const photoEl = document.getElementById('navUserPhoto');

  // Get data from localStorage or defaults
  const name = localStorage.getItem('horizon_userName') || 'João da Silva';
  const role = localStorage.getItem('horizon_userRole') || 'Analista de RH Sênior';
  const photo = localStorage.getItem('horizon_userPhoto') || '/Horizon-frontend/pagina-abas/editar-perfil/img/proxy-image';

  if (nameEl) nameEl.textContent = name;
  if (roleEl) roleEl.textContent = role;
  if (photoEl) photoEl.src = photo;
}

document.addEventListener('DOMContentLoaded', loadNavbar);
