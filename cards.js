// =====Configuration =====
const CONFIG = {
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzT98lT-rWPtX9nl7MJ8uy5xQDmHtjqS3ShG5MifPoTesMnX68hm6LhVKCtasxPpWK8/exec'
};

let currentEditingRow = null;

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', function () {
    loadData();

    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', loadData);

    // Close modal on outside click
    document.getElementById('editModal').addEventListener('click', function (e) {
        if (e.target === this) {
            closeModal();
        }
    });
});

// ===== Load Data =====
async function loadData() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const cardsContainer = document.getElementById('cardsContainer');
    const emptyState = document.getElementById('emptyState');

    // Show loading
    loadingSpinner.style.display = 'flex';
    cardsContainer.style.display = 'none';
    emptyState.style.display = 'none';

    try {
        const response = await fetch(`${CONFIG.SCRIPT_URL}?action=get`);
        const result = await response.json();

        loadingSpinner.style.display = 'none';

        if (result.status === 'success' && result.items && result.items.length > 0) {
            displayCards(result.items);
            cardsContainer.style.display = 'grid';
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
    container.innerHTML = '';

    items.forEach((item, index) => {
        const card = createCard(item, index);
        container.appendChild(card);
    });
}

// ===== Create Card =====
function createCard(item, index) {
    const card = document.createElement('div');
    card.className = 'data-card';
    card.style.animationDelay = `${index * 0.05}s`;
    card.onclick = () => openEditModal(item);

    // Check if has editable data
    const hasEditableData = item.colH || item.colI || item.colJ || item.colK || item.colL || item.colM || item.colN;

    card.innerHTML = `
        <div class="card-header">
            <div class="card-title">Satır ${item.rowIndex}</div>
            <div class="card-badge">${hasEditableData ? 'Dolu' : 'Boş'}</div>
        </div>
        
        <div class="card-row">
            <span class="card-label">A</span>
            <span class="card-value ${item.colA ? '' : 'empty'}">${item.colA || 'Boş'}</span>
        </div>
        <div class="card-row">
            <span class="card-label">B</span>
            <span class="card-value ${item.colB ? '' : 'empty'}">${item.colB || 'Boş'}</span>
        </div>
        <div class="card-row">
            <span class="card-label">C</span>
            <span class="card-value ${item.colC ? '' : 'empty'}">${item.colC || 'Boş'}</span>
        </div>
        <div class="card-row">
            <span class="card-label">D</span>
            <span class="card-value ${item.colD ? '' : 'empty'}">${item.colD || 'Boş'}</span>
        </div>
        <div class="card-row">
            <span class="card-label">E</span>
            <span class="card-value ${item.colE ? '' : 'empty'}">${item.colE || 'Boş'}</span>
        </div>
        <div class="card-row">
            <span class="card-label">F</span>
            <span class="card-value ${item.colF ? '' : 'empty'}">${item.colF || 'Boş'}</span>
        </div>
        <div class="card-row">
            <span class="card-label">G</span>
            <span class="card-value ${item.colG ? '' : 'empty'}">${item.colG || 'Boş'}</span>
        </div>
    `;

    return card;
}

// ===== Open Edit Modal =====
function openEditModal(item) {
    currentEditingRow = item;

    // Populate read-only fields
    const readOnlyContainer = document.getElementById('readOnlyFields');
    readOnlyContainer.innerHTML = `
        <div class="read-only-item">
            <div class="read-only-label">A</div>
            <div class="read-only-value">${item.colA || '-'}</div>
        </div>
        <div class="read-only-item">
            <div class="read-only-label">B</div>
            <div class="read-only-value">${item.colB || '-'}</div>
        </div>
        <div class="read-only-item">
            <div class="read-only-label">C</div>
            <div class="read-only-value">${item.colC || '-'}</div>
        </div>
        <div class="read-only-item">
            <div class="read-only-label">D</div>
            <div class="read-only-value">${item.colD || '-'}</div>
        </div>
        <div class="read-only-item">
            <div class="read-only-label">E</div>
            <div class="read-only-value">${item.colE || '-'}</div>
        </div>
        <div class="read-only-item">
            <div class="read-only-label">F</div>
            <div class="read-only-value">${item.colF || '-'}</div>
        </div>
        <div class="read-only-item">
            <div class="read-only-label">G</div>
            <div class="read-only-value">${item.colG || '-'}</div>
        </div>
    `;

    // Populate editable fields
    const editForm = document.getElementById('editForm');
    editForm.innerHTML = `
        <div class="form-group">
            <label for="fieldH">H Sütunu</label>
            <input type="text" id="fieldH" value="${item.colH || ''}" placeholder="H sütunu için veri girin">
        </div>
        <div class="form-group">
            <label for="fieldI">I Sütunu</label>
            <input type="text" id="fieldI" value="${item.colI || ''}" placeholder="I sütunu için veri girin">
        </div>
        <div class="form-group">
            <label for="fieldJ">J Sütunu</label>
            <input type="text" id="fieldJ" value="${item.colJ || ''}" placeholder="J sütunu için veri girin">
        </div>
        <div class="form-group">
            <label for="fieldK">K Sütunu</label>
            <input type="text" id="fieldK" value="${item.colK || ''}" placeholder="K sütunu için veri girin">
        </div>
        <div class="form-group">
            <label for="fieldL">L Sütunu</label>
            <input type="text" id="fieldL" value="${item.colL || ''}" placeholder="L sütunu için veri girin">
        </div>
        <div class="form-group">
            <label for="fieldM">M Sütunu</label>
            <input type="text" id="fieldM" value="${item.colM || ''}" placeholder="M sütunu için veri girin">
        </div>
        <div class="form-group">
            <label for="fieldN">N Sütunu</label>
            <textarea id="fieldN" rows="3" placeholder="N sütunu için veri girin">${item.colN || ''}</textarea>
        </div>
    `;

    // Show modal
    document.getElementById('editModal').classList.add('active');
}

// ===== Close Modal =====
function closeModal() {
    document.getElementById('editModal').classList.remove('active');
    currentEditingRow = null;
}

// ===== Save Data =====
async function saveData() {
    if (!currentEditingRow) return;

    const data = {
        action: 'add',
        rowIndex: currentEditingRow.rowIndex,
        colH: document.getElementById('fieldH').value,
        colI: document.getElementById('fieldI').value,
        colJ: document.getElementById('fieldJ').value,
        colK: document.getElementById('fieldK').value,
        colL: document.getElementById('fieldL').value,
        colM: document.getElementById('fieldM').value,
        colN: document.getElementById('fieldN').value
    };

    try {
        const response = await fetch(CONFIG.SCRIPT_URL, {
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
        background: ${type === 'success' ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.4s ease;
        max-width: 320px;
        font-weight: 500;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 3000);
}

// ===== Utility: Escape HTML =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
