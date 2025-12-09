// Storage helper functions
const StorageHelper = {
    async getAllPrompts() {
        return new Promise((resolve) => {
            chrome.storage.local.get(['prompts'], (result) => {
                resolve(result.prompts || []);
            });
        });
    },

    async savePrompt(prompt) {
        return new Promise((resolve) => {
            this.getAllPrompts().then((prompts) => {
                const newPrompt = {
                    id: Date.now(),
                    title: prompt.title,
                    text: prompt.text,
                    category: prompt.category || '',
                    createdAt: new Date().toISOString(),
                    ...prompt
                };
                prompts.push(newPrompt);
                chrome.storage.local.set({ prompts }, () => {
                    resolve(newPrompt);
                });
            });
        });
    },

    async deletePrompt(id) {
        return new Promise((resolve) => {
            this.getAllPrompts().then((prompts) => {
                const filtered = prompts.filter(p => p.id !== id);
                chrome.storage.local.set({ prompts: filtered }, () => {
                    resolve();
                });
            });
        });
    },

    async updatePrompt(id, updates) {
        return new Promise((resolve) => {
            this.getAllPrompts().then((prompts) => {
                const index = prompts.findIndex(p => p.id === id);
                if (index !== -1) {
                    prompts[index] = { ...prompts[index], ...updates };
                    chrome.storage.local.set({ prompts }, () => {
                        resolve(prompts[index]);
                    });
                } else {
                    resolve(null);
                }
            });
        });
    }
};

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        
        // Remove active class from all tabs and buttons
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
        
        // Load prompts when switching to view tab
        if (tabName === 'view-tab') {
            loadPrompts();
        }
    });
});

// Save prompt
document.getElementById('save-btn').addEventListener('click', async () => {
    const title = document.getElementById('prompt-title').value.trim();
    const text = document.getElementById('prompt-text').value.trim();
    const category = document.getElementById('prompt-category').value.trim();
    const messageEl = document.getElementById('save-message');

    if (!title || !text) {
        messageEl.textContent = '⚠️ Please fill in title and prompt';
        messageEl.classList.add('error');
        messageEl.classList.remove('success');
        return;
    }

    try {
        await StorageHelper.savePrompt({ title, text, category });
        
        // Clear form
        document.getElementById('prompt-title').value = '';
        document.getElementById('prompt-text').value = '';
        document.getElementById('prompt-category').value = '';
        
        messageEl.textContent = '✅ Prompt saved successfully!';
        messageEl.classList.add('success');
        messageEl.classList.remove('error');
        
        setTimeout(() => {
            messageEl.classList.remove('success');
        }, 3000);
    } catch (error) {
        messageEl.textContent = '❌ Failed to save prompt';
        messageEl.classList.add('error');
        messageEl.classList.remove('success');
    }
});

// Load and display prompts
async function loadPrompts() {
    const prompts = await StorageHelper.getAllPrompts();
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    const filteredPrompts = prompts.filter(p => 
        p.title.toLowerCase().includes(searchTerm) ||
        p.text.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
    );

    const promptsList = document.getElementById('prompts-list');
    const noPrompts = document.getElementById('no-prompts');

    if (filteredPrompts.length === 0) {
        promptsList.innerHTML = '';
        noPrompts.style.display = 'block';
        return;
    }

    noPrompts.style.display = 'none';
    promptsList.innerHTML = filteredPrompts.map(prompt => `
        <div class="prompt-item">
            <div class="prompt-item-header">
                <span class="prompt-item-title">${escapeHtml(prompt.title)}</span>
                ${prompt.category ? `<span class="prompt-item-category">${escapeHtml(prompt.category)}</span>` : ''}
            </div>
            <div class="prompt-item-text">${escapeHtml(prompt.text)}</div>
            <div class="prompt-item-actions">
                <button class="btn btn-secondary copy-btn" data-id="${prompt.id}">📋 Copy</button>
                <button class="btn btn-secondary edit-btn" data-id="${prompt.id}">✏️ Edit</button>
                <button class="btn btn-danger delete-btn" data-id="${prompt.id}">🗑️</button>
            </div>
        </div>
    `).join('');

    // Attach event listeners
    attachPromptListeners();
}

// Attach listeners to prompt items
function attachPromptListeners() {
    // Copy button
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            const prompts = await StorageHelper.getAllPrompts();
            const prompt = prompts.find(p => p.id === id);
            
            if (prompt) {
                await navigator.clipboard.writeText(prompt.text);
                const originalText = e.target.textContent;
                e.target.textContent = '✅ Copied!';
                setTimeout(() => {
                    e.target.textContent = originalText;
                }, 2000);
            }
        });
    });

    // Delete button
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            if (confirm('Are you sure you want to delete this prompt?')) {
                const id = parseInt(e.target.getAttribute('data-id'));
                await StorageHelper.deletePrompt(id);
                loadPrompts();
            }
        });
    });

    // Edit button
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            const prompts = await StorageHelper.getAllPrompts();
            const prompt = prompts.find(p => p.id === id);
            
            if (prompt) {
                // Switch to save tab and populate form
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
                
                document.querySelector('[data-tab="save-tab"]').classList.add('active');
                document.getElementById('save-tab').classList.add('active');
                
                // Fill form with prompt data
                document.getElementById('prompt-title').value = prompt.title;
                document.getElementById('prompt-text').value = prompt.text;
                document.getElementById('prompt-category').value = prompt.category;
                
                // Change button to update
                const saveBtn = document.getElementById('save-btn');
                saveBtn.textContent = '💾 Update Prompt';
                saveBtn.dataset.editId = id;
            }
        });
    });
}

// Handle update or save
document.getElementById('save-btn').addEventListener('click', async () => {
    const title = document.getElementById('prompt-title').value.trim();
    const text = document.getElementById('prompt-text').value.trim();
    const category = document.getElementById('prompt-category').value.trim();
    const messageEl = document.getElementById('save-message');
    const saveBtn = document.getElementById('save-btn');
    const editId = saveBtn.dataset.editId ? parseInt(saveBtn.dataset.editId) : null;

    if (!title || !text) {
        messageEl.textContent = '⚠️ Please fill in title and prompt';
        messageEl.classList.add('error');
        messageEl.classList.remove('success');
        return;
    }

    try {
        if (editId) {
            // Update existing prompt
            await StorageHelper.updatePrompt(editId, { title, text, category });
            messageEl.textContent = '✅ Prompt updated successfully!';
            delete saveBtn.dataset.editId;
            saveBtn.textContent = '💾 Save Prompt';
        } else {
            // Save new prompt
            await StorageHelper.savePrompt({ title, text, category });
            messageEl.textContent = '✅ Prompt saved successfully!';
        }
        
        // Clear form
        document.getElementById('prompt-title').value = '';
        document.getElementById('prompt-text').value = '';
        document.getElementById('prompt-category').value = '';
        
        messageEl.classList.add('success');
        messageEl.classList.remove('error');
        
        setTimeout(() => {
            messageEl.classList.remove('success');
        }, 3000);
    } catch (error) {
        messageEl.textContent = '❌ Failed to save prompt';
        messageEl.classList.add('error');
        messageEl.classList.remove('success');
    }
});

// Search functionality
document.getElementById('search-input').addEventListener('input', () => {
    loadPrompts();
});

// Helper function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initial load
window.addEventListener('DOMContentLoaded', () => {
    loadPrompts();
});
