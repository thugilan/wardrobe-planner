// ===========================
// Application State
// ===========================
const state = {
    selectedGender: null,
    wardrobeImage: null,
    suggestions: [],
    allSuggestions: [], // Store all suggestions before filtering
    collections: [],
    calendar: {},
    currentMonth: new Date(),
    selectedOutfitForTryon: null,
    selectedCategory: 'all',
};

// AI Logic Removed

const utils = {
    generateId: () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,

    formatDate: (date) => {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    getMonthName: (date) => {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long'
        });
    },

    getDaysInMonth: (date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    },

    getFirstDayOfMonth: (date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    },

    isSameDay: (date1, date2) => {
        return date1.getFullYear() === date2.getFullYear() &&
            date1.getMonth() === date2.getMonth() &&
            date1.getDate() === date2.getDate();
    },

    saveToLocalStorage: () => {
        localStorage.setItem('wardrobeImage', state.wardrobeImage);
        localStorage.setItem('collections', JSON.stringify(state.collections));
        localStorage.setItem('calendar', JSON.stringify(state.calendar));
        localStorage.setItem('selectedGender', state.selectedGender);
    },

    loadFromLocalStorage: () => {
        const wardrobeImage = localStorage.getItem('wardrobeImage');
        const collections = localStorage.getItem('collections');
        const calendar = localStorage.getItem('calendar');
        const selectedGender = localStorage.getItem('selectedGender');

        if (wardrobeImage) state.wardrobeImage = wardrobeImage;
        if (collections) state.collections = JSON.parse(collections);
        if (calendar) state.calendar = JSON.parse(calendar);
        if (selectedGender) state.selectedGender = selectedGender;
    }
};

// ===========================
// Navigation
// ===========================
const navigation = {
    init: () => {
        const navLinks = document.querySelectorAll('.nav-link');
        const menuToggle = document.getElementById('menuToggle');
        const navLinksContainer = document.getElementById('navLinks');
        const navbar = document.getElementById('navbar');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageName = link.dataset.page;
                navigation.navigateTo(pageName);

                navLinksContainer.classList.remove('active');
            });
        });

        menuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });

        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    },

    navigateTo: (pageName) => {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });

        if (pageName === 'collections') {
            collections.render();
        } else if (pageName === 'calendar') {
            calendar.render();
        }
    }
};

// ===========================
// Landing Page
// ===========================
const landing = {
    init: () => {
        const genderCards = document.querySelectorAll('.gender-card');

        genderCards.forEach(card => {
            card.addEventListener('click', () => {
                const gender = card.dataset.gender;
                state.selectedGender = gender;

                genderCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');

                utils.saveToLocalStorage();

                setTimeout(() => {
                    navigation.navigateTo('wardrobe');
                }, 500);
            });
        });

        if (state.selectedGender) {
            const selectedCard = document.querySelector(`[data-gender="${state.selectedGender}"]`);
            if (selectedCard) {
                selectedCard.classList.add('selected');
            }
        }
    }
};

// ===========================
// Wardrobe Management
// ===========================
const wardrobe = {
    init: () => {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                wardrobe.handleFile(files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                wardrobe.handleFile(file);
            }
        });

        wardrobe.render();
    },

    handleFile: (file) => {
        if (file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024) {
            const reader = new FileReader();
            reader.onload = (e) => {
                state.wardrobeImage = e.target.result;
                utils.saveToLocalStorage();
                wardrobe.render();

                // Auto-navigate and generate suggestions
                setTimeout(() => {
                    navigation.navigateTo('suggestions');
                    suggestions.generate();
                }, 1000);
            };
            reader.readAsDataURL(file);
        } else {
            alert('Please upload an image file under 10MB');
        }
    },

    removeImage: () => {
        state.wardrobeImage = null;
        utils.saveToLocalStorage();
        wardrobe.render();
    },

    render: () => {
        const display = document.getElementById('wardrobeDisplay');

        if (!state.wardrobeImage) {
            display.innerHTML = '';
            return;
        }

        display.innerHTML = `
            <div class="wardrobe-image-container">
                <img src="${state.wardrobeImage}" alt="My Wardrobe" class="wardrobe-image">
                <div class="wardrobe-overlay">
                    <div class="wardrobe-actions">
                        <button class="btn-primary" onclick="navigation.navigateTo('suggestions')">
                            View Suggestions
                        </button>
                        <button class="btn-secondary" onclick="wardrobe.removeImage()">
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
};

// ===========================
// Category Filters
// ===========================
const categories = {
    init: () => {
        const categoryBtns = document.querySelectorAll('.category-btn');

        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                state.selectedCategory = category;

                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                categories.filterSuggestions();
            });
        });
    },

    filterSuggestions: () => {
        if (state.selectedCategory === 'all') {
            state.suggestions = [...state.allSuggestions];
        } else {
            state.suggestions = state.allSuggestions.filter(s =>
                s.category && s.category.toLowerCase() === state.selectedCategory.toLowerCase()
            );
        }
        suggestions.render();
        virtualTryon.render();
    }
};

// ===========================
// Suggestions with Indian Attire Focus
// ===========================
const suggestions = {
    init: () => {
        const generateBtn = document.getElementById('generateSuggestions');

        generateBtn.addEventListener('click', () => {
            suggestions.generate();
        });

        // Hide API key section since we use config.js
        const apiKeySection = document.getElementById('apiKeySection');
        if (apiKeySection) {
            apiKeySection.style.display = 'none';
        }
    },

    generate: async () => {
        if (!state.wardrobeImage) {
            alert('Please upload your wardrobe image first!');
            navigation.navigateTo('wardrobe');
            return;
        }

        const grid = document.getElementById('suggestionsGrid');
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="loading-spinner"></div>
                <h3 style="margin-top: var(--spacing-lg);">Analyzing your Indian wardrobe...</h3>
            </div>
        `;

        try {
            const apiSuggestions = await suggestions.callNvidiaAPI();
            if (apiSuggestions && apiSuggestions.length > 0) {
                state.allSuggestions = apiSuggestions;
                state.suggestions = apiSuggestions;
            } else {
                throw new Error("No suggestions returned from the model.");
            }
        } catch (error) {
            console.error('Error fetching from Nvidia:', error);
            console.warn('Falling back to mock suggestions due to error.');

            // Add a temporary warning element above the grid
            const warningBanner = document.createElement('div');
            warningBanner.style.gridColumn = '1 / -1';
            warningBanner.style.padding = 'var(--spacing-md)';
            warningBanner.style.background = 'var(--color-bg-secondary)';
            warningBanner.style.border = '1px solid var(--color-border)';
            warningBanner.style.borderRadius = 'var(--radius-md)';
            warningBanner.style.marginBottom = 'var(--spacing-lg)';
            warningBanner.style.color = 'var(--color-text-secondary)';
            warningBanner.style.fontSize = 'var(--font-size-sm)';
            warningBanner.innerHTML = `<strong>Note:</strong> Currently displaying mock offline data. The live AI connection failed (likely due to secure browser CORS restrictions on the frontend).`;

            grid.innerHTML = '';
            grid.appendChild(warningBanner);

            state.allSuggestions = suggestions.getMockSuggestions();
            state.suggestions = state.allSuggestions;
        }

        suggestions.render();

        // Show category filters
        const categoryFilters = document.getElementById('categoryFilters');
        if (categoryFilters) {
            categoryFilters.style.display = 'flex';
        }

        // Show virtual try-on
        document.getElementById('virtualTryonSection').style.display = 'block';
        virtualTryon.render();
    },

    callNvidiaAPI: async () => {
        const invokeUrl = "https://integrate.api.nvidia.com/v1/chat/completions";
        // Use allorigins to bypass CORS
        const proxyUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(invokeUrl);
        const apiKey = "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";

        const genderText = state.selectedGender === 'women' ?
            'Women (sarees, salwar kameez, kurtas, lehengas, dupattas, churidars, etc.)' :
            'Men (kurtas, sherwanis, dhotis, pajamas, nehru jackets, bandhgalas, etc.)';

        const prompt = `You are an expert fashion stylist. Based on the selected gender (${genderText}), create exactly 3 distinct outfit combinations. 
Do not explain, just return a strictly valid JSON array. Each object MUST have this exact structure:
[
  {
    "occasion": "Diwali Celebration",
    "category": "Festive",
    "topItem": "Red Silk Saree with Gold Border",
    "topColor": "#C41E3A",
    "bottomItem": "Matching Red Petticoat",
    "bottomColor": "#8B0000",
    "accessories": "Gold Jewelry, Red Bindi",
    "description": "Perfect festive look with traditional red and gold combination for Diwali celebrations.",
    "topPosition": {"top": "15%", "left": "25%", "width": "50%", "height": "25%"},
    "bottomPosition": {"top": "45%", "left": "30%", "width": "40%", "height": "35%"}
  }
]`;

        const payload = {
            "model": "meta/llama-3.1-8b-instruct",
            "messages": [{ "role": "user", "content": prompt }],
            "max_tokens": 1024,
            "temperature": 0.60,
            "top_p": 0.95,
            "top_k": 20,
            "presence_penalty": 0,
            "repetition_penalty": 1,
            "stream": false
        };

        try {
            // Use local proxy to bypass browser CORS constraints
            const proxyUrl = "http://localhost:8000/api/nvidia";

            const response = await fetch(proxyUrl, {
                method: 'POST',
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const err = await response.text();
                throw new Error(`API Error: ${response.status} - ${err}`);
            }

            const rawText = await response.text();
            let data;
            try {
                data = JSON.parse(rawText);
            } catch (err) {
                // If it crashes here, NVIDIA answered with a 2xx block page!
                console.error("Failed to parse NVIDIA JSON. Raw response from proxy:", rawText.slice(0, 200) + '...');
                throw new Error('NVIDIA API returned HTML or an invalid format instead of JSON. See console for details.');
            }

            const text = data.choices[0]?.message?.content;

            if (!text) throw new Error('No response content in the parsed JSON structure.');

            let jsonText = text;
            const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
            const bracketMatch = text.match(/\[[\s\S]*\]/);

            if (jsonMatch) {
                jsonText = jsonMatch[1];
            } else if (bracketMatch) {
                jsonText = bracketMatch[0];
            }

            const outfits = JSON.parse(jsonText);

            return outfits.map(outfit => ({
                ...outfit,
                id: utils.generateId()
            }));

        } catch (e) {
            console.error("API Proxy Error:", e.message);
            throw e;
        }
    },

    getMockSuggestions: () => {
        const womenSuggestions = [
            {
                id: utils.generateId(),
                occasion: 'Diwali Celebration',
                category: 'Festive',
                topItem: 'Red Silk Saree with Gold Border',
                topColor: '#C41E3A',
                bottomItem: 'Matching Red Petticoat',
                bottomColor: '#8B0000',
                accessories: 'Gold Jewelry, Red Bindi',
                description: 'Perfect festive look with traditional red and gold combination for Diwali celebrations.',
                topPosition: { top: '15%', left: '25%', width: '50%', height: '25%' },
                bottomPosition: { top: '45%', left: '30%', width: '40%', height: '35%' }
            },
            {
                id: utils.generateId(),
                occasion: 'Office Casual',
                category: 'Office',
                topItem: 'Beige Cotton Kurta',
                topColor: '#D4A574',
                bottomItem: 'White Churidar',
                bottomColor: '#F5F5F5',
                accessories: 'Simple Earrings',
                description: 'Comfortable and professional look perfect for office wear.',
                topPosition: { top: '18%', left: '28%', width: '44%', height: '22%' },
                bottomPosition: { top: '42%', left: '32%', width: '36%', height: '38%' }
            },
            {
                id: utils.generateId(),
                occasion: 'Wedding Function',
                category: 'Wedding',
                topItem: 'Pink Lehenga with Embroidery',
                topColor: '#FF69B4',
                bottomItem: 'Matching Pink Skirt',
                bottomColor: '#FF1493',
                accessories: 'Heavy Jewelry, Dupatta',
                description: 'Elegant wedding attire with beautiful embroidery work.',
                topPosition: { top: '16%', left: '26%', width: '48%', height: '24%' },
                bottomPosition: { top: '44%', left: '31%', width: '38%', height: '36%' }
            }
        ];

        const menSuggestions = [
            {
                id: utils.generateId(),
                occasion: 'Diwali Celebration',
                category: 'Festive',
                topItem: 'Maroon Silk Kurta',
                topColor: '#800000',
                bottomItem: 'Cream Dhoti',
                bottomColor: '#FFFDD0',
                accessories: 'Gold Watch',
                description: 'Traditional festive look perfect for Diwali celebrations.',
                topPosition: { top: '15%', left: '25%', width: '50%', height: '25%' },
                bottomPosition: { top: '45%', left: '30%', width: '40%', height: '35%' }
            },
            {
                id: utils.generateId(),
                occasion: 'Office Casual',
                category: 'Office',
                topItem: 'White Cotton Kurta',
                topColor: '#FFFFFF',
                bottomItem: 'Navy Blue Pajama',
                bottomColor: '#000080',
                accessories: 'Leather Watch',
                description: 'Smart casual look suitable for modern office environments.',
                topPosition: { top: '18%', left: '28%', width: '44%', height: '22%' },
                bottomPosition: { top: '42%', left: '32%', width: '36%', height: '38%' }
            },
            {
                id: utils.generateId(),
                occasion: 'Wedding Function',
                category: 'Wedding',
                topItem: 'Golden Sherwani',
                topColor: '#FFD700',
                bottomItem: 'Cream Churidar',
                bottomColor: '#F5F5DC',
                accessories: 'Turban, Brooch',
                description: 'Royal wedding attire with golden embroidery.',
                topPosition: { top: '16%', left: '26%', width: '48%', height: '24%' },
                bottomPosition: { top: '44%', left: '31%', width: '38%', height: '36%' }
            }
        ];

        return state.selectedGender === 'women' ? womenSuggestions : menSuggestions;
    },

    saveToCollection: (suggestionId) => {
        const suggestion = state.suggestions.find(s => s.id === suggestionId);
        if (suggestion && !state.collections.find(c => c.id === suggestionId)) {
            state.collections.push({
                ...suggestion,
                savedDate: new Date().toISOString()
            });
            utils.saveToLocalStorage();

            alert('Saved to collections!');
            suggestions.render();
        }
    },

    render: () => {
        const grid = document.getElementById('suggestionsGrid');

        if (state.suggestions.length === 0) {
            grid.innerHTML = `
                < div class= "empty-state" style="grid-column: 1 / -1;" >
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                    </svg>
                    <h3>No suggestions yet</h3>
                    <p>Upload your wardrobe image to get AI-powered outfit ideas</p>
                </div >
    `;
            return;
        }

        grid.innerHTML = state.suggestions.map(suggestion => {
            const isSaved = state.collections.find(c => c.id === suggestion.id);
            return `
    < div class="suggestion-card" >
                    <div class="outfit-visual-container" onclick="suggestions.viewDetails('${suggestion.id}')">
                        <img src="${state.wardrobeImage}" alt="Wardrobe" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.7;">
                        <div class="item-highlight" style="
                            position: absolute;
                            top: ${suggestion.topPosition.top};
                            left: ${suggestion.topPosition.left};
                            width: ${suggestion.topPosition.width};
                            height: ${suggestion.topPosition.height};
                        "></div>
                        <div class="item-highlight" style="
                            position: absolute;
                            top: ${suggestion.bottomPosition.top};
                            left: ${suggestion.bottomPosition.left};
                            width: ${suggestion.bottomPosition.width};
                            height: ${suggestion.bottomPosition.height};
                        "></div>
                    </div>
                    <div class="suggestion-content">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-sm);">
                            <h3 class="suggestion-title">${suggestion.occasion}</h3>
                            ${suggestion.category ? `<span style="background: var(--color-primary); color: var(--color-secondary); padding: 4px 12px; border-radius: var(--radius-full); font-size: var(--font-size-xs); font-weight: 700;">${suggestion.category}</span>` : ''}
                        </div>
                        <p class="suggestion-description">${suggestion.description}</p>
                        ${suggestion.accessories ? `<p style="font-size: var(--font-size-sm); color: var(--color-text-tertiary); margin-top: var(--spacing-xs);">${suggestion.accessories}</p>` : ''}
                        <div class="suggestion-actions">
                            <button class="btn-secondary" onclick="suggestions.viewDetails('${suggestion.id}')">
                                View Details
                            </button>
                            <button class="btn-secondary ${isSaved ? 'saved' : ''}" onclick="suggestions.saveToCollection('${suggestion.id}')">
                                ${isSaved ? 'Saved' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div >
    `;
        }).join('');
    },

    viewDetails: (suggestionId) => {
        const suggestion = state.suggestions.find(s => s.id === suggestionId);
        if (!suggestion) return;

        modal.show(`
    < div style = "position: relative; height: 500px; margin-bottom: var(--spacing-xl);" >
                <img src="${state.wardrobeImage}" alt="Wardrobe" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-lg);">
                <div class="item-highlight" style="
                    position: absolute;
                    top: ${suggestion.topPosition.top};
                    left: ${suggestion.topPosition.left};
                    width: ${suggestion.topPosition.width};
                    height: ${suggestion.topPosition.height};
                "></div>
                <div class="item-highlight" style="
                    position: absolute;
                    top: ${suggestion.bottomPosition.top};
                    left: ${suggestion.bottomPosition.left};
                    width: ${suggestion.bottomPosition.width};
                    height: ${suggestion.bottomPosition.height};
                "></div>
            </div>
            <div class="modal-outfit-details">
                <h3>${suggestion.occasion}</h3>
                ${suggestion.category ? `<p><strong>Category:</strong> ${suggestion.category}</p>` : ''}
                <p><strong>Top:</strong> ${suggestion.topItem}</p>
                <p><strong>Bottom:</strong> ${suggestion.bottomItem}</p>
                ${suggestion.accessories ? `<p><strong>Accessories:</strong> ${suggestion.accessories}</p>` : ''}
                <p style="margin-top: var(--spacing-md);">${suggestion.description}</p>
                <div class="modal-actions" style="margin-top: var(--spacing-xl); display: flex; gap: var(--spacing-md);">
                    <button class="btn-primary" onclick="suggestions.saveToCollection('${suggestion.id}'); modal.hide();">
                        Save to Collections
                    </button>
                    <button class="btn-secondary" onclick="virtualTryon.selectOutfit('${suggestion.id}'); modal.hide(); document.getElementById('virtualTryonSection').scrollIntoView({behavior: 'smooth'});">
                        Try On Mannequin
                    </button>
                </div>
            </div>
`);
    }
};

// ===========================
// Virtual Try-On - FIXED
// ===========================
const virtualTryon = {
    render: () => {
        const container = document.getElementById('mannequinContainer');
        const selectors = document.getElementById('outfitSelectors');

        if (!container || !selectors) return;

        // Render mannequin with clothing layers
        const selectedOutfit = state.suggestions.find(o => o.id === state.selectedOutfitForTryon);
        const topColor = selectedOutfit ? selectedOutfit.topColor : '#E0E0E0';
        const bottomColor = selectedOutfit ? selectedOutfit.bottomColor : '#E0E0E0';

        container.innerHTML = `
    < div class="mannequin-base" >
        <svg width="300" height="550" viewBox="0 0 300 550" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Head -->
            <circle cx="150" cy="50" r="35" fill="#E0E0E0" stroke="#BDBDBD" stroke-width="2" />

            <!-- Neck -->
            <rect x="140" y="80" width="20" height="30" fill="#E0E0E0" stroke="#BDBDBD" stroke-width="2" />

            <!-- Top Clothing (Torso + Arms) -->
            <path d="M100 110 L200 110 L190 250 L110 250 Z" fill="${topColor}" stroke="#000" stroke-width="2" opacity="0.9" />
            <rect x="70" y="120" width="30" height="120" rx="15" fill="${topColor}" stroke="#000" stroke-width="2" opacity="0.9" />
            <rect x="200" y="120" width="30" height="120" rx="15" fill="${topColor}" stroke="#000" stroke-width="2" opacity="0.9" />

            <!-- Bottom Clothing (Legs) -->
            <rect x="115" y="250" width="30" height="230" rx="15" fill="${bottomColor}" stroke="#000" stroke-width="2" opacity="0.9" />
            <rect x="155" y="250" width="30" height="230" rx="15" fill="${bottomColor}" stroke="#000" stroke-width="2" opacity="0.9" />
        </svg>
            </div >
    `;

        // Render outfit selectors
        if (state.suggestions.length === 0) {
            selectors.innerHTML = '<p style="color: var(--color-text-secondary);">Generate suggestions first</p>';
            return;
        }

        selectors.innerHTML = state.suggestions.map(outfit => `
    < div class="outfit-selector ${state.selectedOutfitForTryon === outfit.id ? 'active' : ''}"
onclick = "virtualTryon.selectOutfit('${outfit.id}')" >
    <div style="display: flex; align-items: center; gap: var(--spacing-md);">
        <div style="display: flex; flex-direction: column; gap: var(--spacing-xs);">
            <div style="width: 50px; height: 30px; background-color: ${outfit.topColor}; border-radius: var(--radius-sm); border: 2px solid #DDD;"></div>
            <div style="width: 50px; height: 40px; background-color: ${outfit.bottomColor}; border-radius: var(--radius-sm); border: 2px solid #DDD;"></div>
        </div>
        <div>
            <strong>${outfit.occasion}</strong>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">${outfit.topItem}</p>
        </div>
    </div>
            </div >
    `).join('');
    },

    selectOutfit: (outfitId) => {
        state.selectedOutfitForTryon = outfitId;
        virtualTryon.render();
    }
};

// ===========================
// Collections
// ===========================
const collections = {
    init: () => {
        collections.render();
    },

    remove: (collectionId) => {
        state.collections = state.collections.filter(c => c.id !== collectionId);
        utils.saveToLocalStorage();
        collections.render();
    },

    render: () => {
        const grid = document.getElementById('collectionsGrid');
        const emptyState = document.getElementById('emptyCollections');

        if (state.collections.length === 0) {
            grid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        grid.style.display = 'grid';
        emptyState.style.display = 'none';

        grid.innerHTML = state.collections.map(collection => `
    < div class="suggestion-card" >
                <div class="outfit-visual-container">
                    <img src="${state.wardrobeImage}" alt="Wardrobe" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.7;">
                    <div class="item-highlight" style="
                        position: absolute;
                        top: ${collection.topPosition.top};
                        left: ${collection.topPosition.left};
                        width: ${collection.topPosition.width};
                        height: ${collection.topPosition.height};
                    "></div>
                    <div class="item-highlight" style="
                        position: absolute;
                        top: ${collection.bottomPosition.top};
                        left: ${collection.bottomPosition.left};
                        width: ${collection.bottomPosition.width};
                        height: ${collection.bottomPosition.height};
                    "></div>
                </div>
                <div class="suggestion-content">
                    <h3 class="suggestion-title">${collection.occasion}</h3>
                    <p class="suggestion-description">${collection.description}</p>
                    <div class="suggestion-actions">
                        <button class="btn-secondary" onclick="collections.remove('${collection.id}')">
                            Remove
                        </button>
                    </div>
                </div>
            </div >
    `).join('');
    }
};

// ===========================
// Calendar
// ===========================
const calendar = {
    init: () => {
        const prevBtn = document.getElementById('prevMonth');
        const nextBtn = document.getElementById('nextMonth');

        prevBtn.addEventListener('click', () => {
            state.currentMonth = new Date(
                state.currentMonth.getFullYear(),
                state.currentMonth.getMonth() - 1,
                1
            );
            calendar.render();
        });

        nextBtn.addEventListener('click', () => {
            state.currentMonth = new Date(
                state.currentMonth.getFullYear(),
                state.currentMonth.getMonth() + 1,
                1
            );
            calendar.render();
        });

        calendar.render();
    },

    render: () => {
        const monthElement = document.getElementById('currentMonth');
        const gridElement = document.getElementById('calendarGrid');

        monthElement.textContent = utils.getMonthName(state.currentMonth);

        const daysInMonth = utils.getDaysInMonth(state.currentMonth);
        const firstDay = utils.getFirstDayOfMonth(state.currentMonth);
        const today = new Date();

        let html = '<div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: var(--spacing-sm); margin-bottom: var(--spacing-md);">';
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(day => {
            html += `< div style = "text-align: center; font-weight: 600; color: var(--color-text-secondary); padding: var(--spacing-sm);" > ${day}</div > `;
        });
        html += '</div><div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: var(--spacing-sm);">';

        for (let i = 0; i < firstDay; i++) {
            html += '<div></div>';
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(state.currentMonth.getFullYear(), state.currentMonth.getMonth(), day);
            const dateKey = date.toISOString().split('T')[0];
            const outfit = state.calendar[dateKey];
            const isToday = utils.isSameDay(date, today);

            html += `
    < div style = "
aspect - ratio: 1;
background: ${outfit ? 'linear-gradient(180deg, ' + outfit.topColor + ' 0%, ' + outfit.topColor + ' 50%, ' + outfit.bottomColor + ' 50%, ' + outfit.bottomColor + ' 100%)' : 'var(--color-surface)'};
border: ${isToday ? '3px solid var(--color-primary)' : '2px solid var(--color-border)'};
border - radius: var(--radius - md);
display: flex;
align - items: center;
justify - content: center;
cursor: pointer;
transition: all var(--transition - base);
font - weight: ${isToday ? '700' : '500'};
color: ${outfit ? 'white' : 'var(--color-text-primary)'};
text - shadow: ${outfit ? '1px 1px 2px rgba(0,0,0,0.5)' : 'none'};
" onmouseover="this.style.transform = 'scale(1.05)'" onmouseout="this.style.transform = 'scale(1)'">
                    ${day}
                </div >
    `;
        }

        html += '</div>';
        gridElement.innerHTML = html;
    }
};

// ===========================
// Modal
// ===========================
const modal = {
    show: (content) => {
        const modalElement = document.getElementById('outfitModal');
        const modalBody = document.getElementById('modalBody');

        modalBody.innerHTML = content;
        modalElement.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    hide: () => {
        const modalElement = document.getElementById('outfitModal');
        modalElement.classList.remove('active');
        document.body.style.overflow = '';
    },

    init: () => {
        const modalClose = document.getElementById('modalClose');
        const modalOverlay = document.querySelector('.modal-overlay');

        modalClose.addEventListener('click', modal.hide);
        modalOverlay.addEventListener('click', modal.hide);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                modal.hide();
            }
        });
    }
};

// ===========================
// Application Initialization
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    utils.loadFromLocalStorage();

    navigation.init();
    landing.init();
    wardrobe.init();
    suggestions.init();
    categories.init();
    collections.init();
    calendar.init();
    modal.init();

    console.log('Indian Wardrobe Planner initialized with Monochromatic theme.');
    console.log('API Key configured');
});
