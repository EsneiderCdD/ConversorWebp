const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const btnSelect = document.getElementById('btn-select');
const fileList = document.getElementById('file-list');
const actions = document.getElementById('actions');
const btnConvert = document.getElementById('btn-convert');
const statusMessage = document.getElementById('status-message');

let filesToUpload = [];

// Event Listeners
btnSelect.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

btnConvert.addEventListener('click', async () => {
    if (filesToUpload.length === 0) return;

    setStatus('Procesando imágenes...', 'loading');
    btnConvert.disabled = true;
    btnConvert.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Convirtiendo...';

    const formData = new FormData();
    filesToUpload.forEach(file => {
        formData.append('images', file);
    });

    try {
        const response = await fetch('/convert', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Error en el servidor');
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = 'imagenes_webp_optimizadas.zip';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);

        setStatus('¡Imágenes convertidas y descargadas!', 'success');
        resetUI();

    } catch (error) {
        console.error(error);
        setStatus('Hubo un error al convertir las imágenes.', 'error');
    } finally {
        btnConvert.disabled = false;
        btnConvert.innerHTML = '<i class="fa-solid fa-bolt"></i> Convertir y Descargar';
    }
});

function handleFiles(files) {
    const validFiles = Array.from(files).filter(file =>
        ['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)
    );

    if (validFiles.length === 0) {
        setStatus('Por favor selecciona imágenes JPG o PNG.', 'error');
        return;
    }

    filesToUpload = [...filesToUpload, ...validFiles];
    updateFileList();
    updateUI();
    setStatus('', '');
}

function updateFileList() {
    fileList.innerHTML = '';
    filesToUpload.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
            <div class="file-info">
                <i class="fa-regular fa-image" style="color: var(--primary)"></i>
                <span class="file-name">${file.name}</span>
                <span style="color: var(--text-muted); font-size: 0.8rem;">(${(file.size / 1024).toFixed(1)} KB)</span>
            </div>
            <i class="fa-solid fa-xmark file-remove" onclick="removeFile(${index})"></i>
        `;
        fileList.appendChild(item);
    });
}

function removeFile(index) {
    filesToUpload.splice(index, 1);
    updateFileList();
    updateUI();
}

// Global scope for onclick
window.removeFile = removeFile;

function updateUI() {
    if (filesToUpload.length > 0) {
        fileList.classList.remove('hidden');
        actions.classList.remove('hidden');
    } else {
        fileList.classList.add('hidden');
        actions.classList.add('hidden');
    }
}

function setStatus(msg, type) {
    statusMessage.textContent = msg;
    statusMessage.className = 'status-message status-' + type;
}

function resetUI() {
    // filesToUpload = []; // Optional: clear list after download
    // updateFileList();
    // updateUI();
}
