// ===== Configuration =====
const CONFIG = {
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzT98lT-rWPtX9nl7MJ8uy5xQDmHtjqS3ShG5MifPoTesMnX68hm6LhVKCtasxPpWK8/exec'
};

let currentEditingRow = null;
let dataHeaders = {}; // Store headers from row 1

// ===== Check Login =====
function checkLogin() {
    const userId = localStorage.getItem('userId');
    const isApproved = localStorage.getItem('isApproved');

    if (!userId || isApproved !== 'true') {
        window.location.href = 'login.html';
        return false;
    }

    return true;
}

// ===== Check User Setup =====
function checkUserSetup() {
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');
    const setupComplete = localStorage.getItem('setupComplete');

    if (!userId || !userName || setupComplete !== 'true') {
        window.location.href = 'settings.html';
        return false;
    }

    return true;
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', function () {
    // Check if we're on the main page - look for cardsContainer instead of dataForm
    const cardsContainer = document.getElementById('cardsContainer');

    if (cardsContainer) {
        if (!checkLogin()) return;

        initializeMainPage();
    }

    // Close modal on outside click
    const editModal = document.getElementById('editModal');
    if (editModal) {
        editModal.addEventListener('click', function (e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
});

async function checkApprovalAndInit() {
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');

    try {
        // Check if user is approved
        const response = await fetch(`${CONFIG.SCRIPT_URL}?action=checkUser&userId=${userId}`);
        const result = await response.json();

        if (result.status === 'success' && result.approved) {
            // User is approved, initialize normally
            initializeMainPage();
        } else if (result.status === 'success' && !result.approved) {
            // User is not approved yet
            showPendingApprovalMessage(userName, userId);
        } else {
            // User not found, show error
            showNotApprovedMessage(userName, userId);
        }
    } catch (error) {
        console.error('Error checking approval:', error);
        // On error, allow access (fallback)
        initializeMainPage();
    }
}

function showPendingApprovalMessage(userName, userId) {
    document.body.innerHTML = `
        <div class="settings-page" style="background: #f5f7fa;">
            <div class="container">
                <div class="settings-card" style="max-width: 600px; background: white;">
                    <h1 style="color: #1a202c; margin-bottom: 1rem;">Yönetici Onayı Bekleniyor</h1>
                    <p style="color: #4a5568;">Merhaba ${userName}, hesabınız henüz onaylanmadı</p>
                    
                    <div style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; margin: 1.5rem 0;">
                        <p style="color: #718096; font-size: 0.875rem; margin-bottom: 0.5rem;">Kullanıcı ID'niz:</p>
                        <p style="color: #1a202c; font-weight: 600; font-size: 1rem; word-break: break-all; font-family: monospace;">${userId}</p>
                    </div>
                    
                    <p style="color: #718096; font-size: 0.9rem;">Lütfen bu ID'yi yöneticinize iletin.</p>
                    
                    <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 1rem; width: 100%;">
                        Yenile
                    </button>
                    
                    <button onclick="resetUser()" class="btn btn-secondary" style="margin-top: 0.5rem; width: 100%; background: #f7fafc; color: #4a5568;">
                        Yeni Kullanıcı Oluştur
                    </button>
                </div>
            </div>
        </div>
    `;
}

function showNotApprovedMessage(userName, userId) {
    showPendingApprovalMessage(userName, userId);
}

function resetUser() {
    localStorage.clear();
    window.location.href = 'settings.html';
}

function initializeMainPage() {
    const userName = localStorage.getItem('userName');

    // Display user info
    displayUserInfo(userName);

    // Setup event listeners
    setupEventListeners();

    // Load initial data
    loadData();
}

// ===== Display User Info =====
function displayUserInfo(userName) {
    const displayNameElement = document.getElementById('displayUserName');
    const userInitialElement = document.getElementById('userInitial');

    if (displayNameElement) {
        displayNameElement.textContent = userName;
    }

    if (userInitialElement && userName) {
        userInitialElement.textContent = userName.charAt(0).toUpperCase();
    }
}

// ===== Setup Event Listeners =====
function setupEventListeners() {
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadData);
    }
}

// ===== Load Data =====
async function loadData() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const cardsContainer = document.getElementById('cardsContainer');
    const emptyState = document.getElementById('emptyState');

    if (!loadingSpinner || !cardsContainer || !emptyState) return;

    // Show loading
    loadingSpinner.style.display = 'flex';
    cardsContainer.style.display = 'none';
    emptyState.style.display = 'none';

    try {
        const response = await fetch(`${CONFIG.SCRIPT_URL}?action=get`);
        const result = await response.json();

        loadingSpinner.style.display = 'none';

        if (result.status === 'success') {
            // Store headers
            dataHeaders = result.headers || {};

            if (result.items && result.items.length > 0) {
                displayCards(result.items);
                cardsContainer.style.display = 'block';
            } else {
                emptyState.style.display = 'flex';
            }
        } else {
            emptyState.style.display = 'flex';
        }

    } catch (error) {
        console.error('Error loading data:', error);
        loadingSpinner.style.display = 'none';
        emptyState.style.display = 'flex';
    }
}

// ===== Display Cards =====
function displayCards(items) {
    const container = document.getElementById('cardsContainer');
    if (!container) return;

    container.innerHTML = '';

    // Group by column E
    const groups = {};
    items.forEach(item => {
        const groupKey = item.colE || 'Diğer';
        if (!groups[groupKey]) {
            groups[groupKey] = [];
        }
        groups[groupKey].push(item);
    });

    // Color palette for groups
    const colors = [
        { light: '#667eea', dark: '#5a67d8' },  // Purple
        { light: '#48bb78', dark: '#38a169' },  // Green
        { light: '#ed8936', dark: '#dd6b20' },  // Orange
        { light: '#4299e1', dark: '#3182ce' },  // Blue
        { light: '#f56565', dark: '#e53e3e' },  // Red
        { light: '#9f7aea', dark: '#805ad5' },  // Violet
        { light: '#38b2ac', dark: '#319795' },  // Teal
        { light: '#ed64a6', dark: '#d53f8c' }   // Pink
    ];

    // Display each group
    let groupIndex = 0;
    Object.keys(groups).sort().forEach(groupName => {
        const groupItems = groups[groupName];
        const colorPalette = colors[groupIndex % colors.length];

        // Create group header
        const groupHeader = document.createElement('div');
        groupHeader.className = 'group-header';
        groupHeader.style.setProperty('--group-color', colorPalette.light);
        groupHeader.style.setProperty('--group-color-dark', colorPalette.dark);

        const eLabel = dataHeaders.colE || 'E';
        groupHeader.innerHTML = `
            <span>📁 ${eLabel}: ${escapeHtml(groupName)}</span>
            <span class="group-count">${groupItems.length}</span>
        `;

        container.appendChild(groupHeader);

        // Create cards for this group
        groupItems.forEach((item, index) => {
            const card = createCard(item, index, colorPalette);
            container.appendChild(card);
        });

        groupIndex++;
    });
}

// ===== Create Card (Horizontal Row Layout) =====
function createCard(item, index, colorPalette) {
    const card = document.createElement('div');
    card.className = 'data-card';
    card.style.animationDelay = `${index * 0.03}s`;
    card.style.setProperty('--group-color', colorPalette.light);
    card.onclick = () => openEditModal(item);

    // Check if has editable data
    const hasEditableData = item.colH || item.colI || item.colJ || item.colK || item.colL || item.colM || item.colN;

    // Create fields to display - use ALL columns A-G with dynamic labels
    const fieldsHTML = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(col => {
        const key = 'col' + col;
        const label = dataHeaders[key] || col;
        const value = item[key] || '';

        if (!value) return ''; // Skip empty values

        return `
            <div class="card-field">
                <div class="card-field-label">${escapeHtml(label)}</div>
                <div class="card-field-value">${escapeHtml(value)}</div>
            </div>
        `;
    }).filter(Boolean).join('');

    card.innerHTML = `
        <div class="card-fields">
            ${fieldsHTML}
        </div>
        <div class="card-badge">${hasEditableData ? '✓ Dolu' : '○ Boş'}</div>
    `;

    return card;
}

// ===== Open Edit Modal =====
function openEditModal(item) {
    currentEditingRow = item;

    // Populate read-only fields with dynamic labels
    const readOnlyContainer = document.getElementById('readOnlyFields');
    if (readOnlyContainer) {
        const readOnlyHTML = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(col => {
            const key = 'col' + col;
            const label = dataHeaders[key] || col;
            const value = item[key] || '-';
            return `
                <div class="read-only-item">
                    <div class="read-only-label">${escapeHtml(label)}</div>
                    <div class="read-only-value">${escapeHtml(value)}</div>
                </div>
            `;
        }).join('');

        readOnlyContainer.innerHTML = readOnlyHTML;
    }

    // Populate editable fields with dynamic labels
    const editForm = document.getElementById('editForm');
    if (editForm) {
        const editableHTML = ['H', 'I', 'J', 'K', 'L', 'M', 'N'].map(col => {
            const key = 'col' + col;
            const label = dataHeaders[key] || col + ' Sütunu';
            const value = item[key] || '';
            const inputType = col === 'N' ? 'textarea' : 'input';

            if (inputType === 'textarea') {
                return `
                    <div class="form-group">
                        <label for="field${col}">${escapeHtml(label)}</label>
                        <textarea id="field${col}" rows="3" placeholder="${escapeHtml(label)} için veri girin">${escapeHtml(value)}</textarea>
                    </div>
                `;
            } else {
                return `
                    <div class="form-group">
                        <label for="field${col}">${escapeHtml(label)}</label>
                        <input type="text" id="field${col}" value="${escapeHtml(value)}" placeholder="${escapeHtml(label)} için veri girin">
                    </div>
                `;
            }
        }).join('');

        editForm.innerHTML = editableHTML;
    }

    // Show modal
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// ===== Close Modal =====
function closeModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.remove('active');
    }
    currentEditingRow = null;
}

// ===== Save Data =====
async function saveData() {
    if (!currentEditingRow) return;

    const data = {
        action: 'add',
        rowIndex: currentEditingRow.rowIndex,
        colH: document.getElementById('fieldH')?.value || '',
        colI: document.getElementById('fieldI')?.value || '',
        colJ: document.getElementById('fieldJ')?.value || '',
        colK: document.getElementById('fieldK')?.value || '',
        colL: document.getElementById('fieldL')?.value || '',
        colM: document.getElementById('fieldM')?.value || '',
        colN: document.getElementById('fieldN')?.value || ''
    };

    try {
        await fetch(CONFIG.SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        showNotification('Veri başarıyla kaydedildi!', 'success');
        closeModal();

        // Reload data after a short delay
        setTimeout(() => {
            loadData();
        }, 1000);

    } catch (error) {
        console.error('Error saving data:', error);
        showNotification('Veri kaydedilirken hata oluştu', 'error');
    }
}

// ===== Show Notification =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : '#f56565'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 320px;
        font-weight: 500;
        font-size: 0.9rem;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== Utility: Escape HTML =====
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
