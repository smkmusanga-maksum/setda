const API_URL = 'http://localhost:3000/api';
let currentUser = null;
let allItems = [];
let currentFilter = 'all';

// ==================== AUTH HANDLERS ====================

// Toggle between login and register
document.getElementById('loginBtn').addEventListener('click', () => {
  showAuthForm('login');
});

document.getElementById('registerBtn').addEventListener('click', () => {
  showAuthForm('register');
});

function showAuthForm(type) {
  document.getElementById('loginForm').classList.toggle('active', type === 'login');
  document.getElementById('registerForm').classList.toggle('active', type === 'register');
  document.getElementById('loginBtn').classList.toggle('active', type === 'login');
  document.getElementById('registerBtn').classList.toggle('active', type === 'register');
}

// Login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();
    
    if (response.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      currentUser = data.user;
      showApp();
      loadItems();
    } else {
      showError('loginError', data.error);
    }
  } catch (error) {
    showError('loginError', 'Connection error');
  }
});

// Register
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('regUsername').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await response.json();
    
    if (response.ok) {
      alert('Registrasi berhasil! Silakan login.');
      document.getElementById('registerForm').reset();
      showAuthForm('login');
    } else {
      showError('regError', data.error);
    }
  } catch (error) {
    showError('regError', 'Connection error');
  }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  currentUser = null;
  allItems = [];
  showAuth();
  document.getElementById('loginForm').reset();
  document.getElementById('registerForm').reset();
});

// ==================== UI HANDLERS ====================

function showAuth() {
  document.getElementById('authContainer').style.display = 'flex';
  document.getElementById('appContainer').style.display = 'none';
}

function showApp() {
  document.getElementById('authContainer').style.display = 'none';
  document.getElementById('appContainer').style.display = 'flex';
  document.getElementById('userDisplay').textContent = `Halo, ${currentUser.username}!`;
}

function showError(elementId, message) {
  const errorEl = document.getElementById(elementId);
  errorEl.textContent = message;
  errorEl.classList.add('show');
  setTimeout(() => {
    errorEl.classList.remove('show');
  }, 5000);
}

// ==================== ITEMS CRUD ====================

// Add Item
document.getElementById('addItemForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('itemTitle').value;
  const description = document.getElementById('itemDescription').value;

  try {
    const response = await fetch(`${API_URL}/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ title, description })
    });

    const data = await response.json();
    
    if (response.ok) {
      document.getElementById('addItemForm').reset();
      loadItems();
    } else {
      showError('addError', data.error);
    }
  } catch (error) {
    showError('addError', 'Gagal menambah item');
  }
});

// Load Items
async function loadItems() {
  try {
    const response = await fetch(`${API_URL}/items`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });

    if (response.ok) {
      allItems = await response.json();
      updateStats();
      renderItems();
    }
  } catch (error) {
    console.error('Error loading items:', error);
  }
}

// Update Stats
function updateStats() {
  const total = allItems.length;
  const active = allItems.filter(item => item.status === 'active').length;
  
  document.getElementById('totalItems').textContent = total;
  document.getElementById('activeItems').textContent = active;
}

// Render Items
function renderItems() {
  const itemsList = document.getElementById('itemsList');
  let filtered = allItems;

  if (currentFilter !== 'all') {
    filtered = allItems.filter(item => item.status === currentFilter);
  }

  if (filtered.length === 0) {
    itemsList.innerHTML = '<p class="empty-message">Tidak ada item. Buat item baru!</p>';
    return;
  }

  itemsList.innerHTML = filtered.map(item => `
    <div class="item-card ${item.status}">
      <div class="item-content ${item.status}">
        <h3>${escapeHtml(item.title)}</h3>
        <p class="item-description">${escapeHtml(item.description)}</p>
        <div class="item-meta">
          <span class="item-status ${item.status}">
            ${item.status === 'active' ? 'Aktif' : 'Selesai'}
          </span>
          <span>${new Date(item.created_at).toLocaleDateString('id-ID')}</span>
        </div>
      </div>
      <div class="item-actions">
        <button class="btn btn-warning" onclick="openEditModal(${item.id})">Edit</button>
        <button class="btn btn-danger" onclick="deleteItem(${item.id})">Hapus</button>
      </div>
    </div>
  `).join('');
}

// Delete Item
async function deleteItem(id) {
  if (!confirm('Yakin ingin menghapus item ini?')) return;

  try {
    const response = await fetch(`${API_URL}/items/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });

    if (response.ok) {
      loadItems();
    } else {
      alert('Gagal menghapus item');
    }
  } catch (error) {
    alert('Error: ' + error.message);
  }
}

// ==================== EDIT MODAL ====================

function openEditModal(id) {
  const item = allItems.find(i => i.id === id);
  if (!item) return;

  document.getElementById('editItemId').value = id;
  document.getElementById('editTitle').value = item.title;
  document.getElementById('editDescription').value = item.description;
  document.getElementById('editStatus').value = item.status;
  document.getElementById('editModal').classList.add('show');
}

function closeEditModal() {
  document.getElementById('editModal').classList.remove('show');
  document.getElementById('editForm').reset();
}

document.querySelector('.close-btn').addEventListener('click', closeEditModal);

document.getElementById('editForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('editItemId').value;
  const title = document.getElementById('editTitle').value;
  const description = document.getElementById('editDescription').value;
  const status = document.getElementById('editStatus').value;

  try {
    const response = await fetch(`${API_URL}/items/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ title, description, status })
    });

    if (response.ok) {
      closeEditModal();
      loadItems();
    } else {
      const data = await response.json();
      showError('editError', data.error);
    }
  } catch (error) {
    showError('editError', 'Gagal mengupdate item');
  }
});

// ==================== FILTER ====================

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.dataset.filter;
    renderItems();
  });
});

// ==================== UTILITIES ====================

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ==================== INIT ====================

// Check if user is already logged in
window.addEventListener('load', () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  if (token && user) {
    currentUser = JSON.parse(user);
    showApp();
    loadItems();
  } else {
    showAuth();
  }
});
