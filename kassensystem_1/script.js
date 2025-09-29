// Kassensystem Application
class BarPOSSystem {
    constructor() {
        this.currentOrder = [];
        this.categories = [
            { id: 1, name: 'Alle', color: '#3498db' },
            { id: 2, name: 'Bier', color: '#f39c12' },
            { id: 3, name: 'Cocktails', color: '#e74c3c' },
            { id: 4, name: 'Wein', color: '#9b59b6' },
            { id: 5, name: 'Spirituosen', color: '#1abc9c' },
            { id: 6, name: 'Alkoholfrei', color: '#27ae60' },
            { id: 7, name: 'Snacks', color: '#e67e22' }
        ];
        
        this.products = [
            // Bier
            { id: 1, name: 'Pils 0,3l', price: 3.50, categoryId: 2, description: 'Frisches Pils vom Fass' },
            { id: 2, name: 'Pils 0,5l', price: 4.50, categoryId: 2, description: 'Frisches Pils vom Fass' },
            { id: 3, name: 'Weißbier 0,5l', price: 4.80, categoryId: 2, description: 'Bayerisches Weißbier' },
            { id: 4, name: 'Kölsch 0,2l', price: 2.80, categoryId: 2, description: 'Kölner Spezialität' },
            
            // Cocktails
            { id: 5, name: 'Mojito', price: 8.50, categoryId: 3, description: 'Rum, Limette, Minze' },
            { id: 6, name: 'Caipirinha', price: 7.80, categoryId: 3, description: 'Cachaça, Limette, Zucker' },
            { id: 7, name: 'Piña Colada', price: 9.20, categoryId: 3, description: 'Rum, Kokosnuss, Ananas' },
            { id: 8, name: 'Margarita', price: 8.90, categoryId: 3, description: 'Tequila, Limette, Cointreau' },
            
            // Wein
            { id: 9, name: 'Riesling 0,2l', price: 5.50, categoryId: 4, description: 'Trockener Weißwein' },
            { id: 10, name: 'Merlot 0,2l', price: 6.20, categoryId: 4, description: 'Fruchtiger Rotwein' },
            { id: 11, name: 'Prosecco 0,1l', price: 4.80, categoryId: 4, description: 'Italienischer Sekt' },
            
            // Spirituosen
            { id: 12, name: 'Whiskey 4cl', price: 6.50, categoryId: 5, description: 'Single Malt Scotch' },
            { id: 13, name: 'Vodka 4cl', price: 5.80, categoryId: 5, description: 'Premium Vodka' },
            { id: 14, name: 'Gin 4cl', price: 6.20, categoryId: 5, description: 'London Dry Gin' },
            
            // Alkoholfrei
            { id: 15, name: 'Cola 0,3l', price: 3.20, categoryId: 6, description: 'Erfrischende Cola' },
            { id: 16, name: 'Wasser 0,3l', price: 2.50, categoryId: 6, description: 'Stilles Mineralwasser' },
            { id: 17, name: 'Orangensaft 0,3l', price: 3.80, categoryId: 6, description: 'Frisch gepresst' },
            
            // Snacks
            { id: 18, name: 'Erdnüsse', price: 4.50, categoryId: 7, description: 'Gesalzene Erdnüsse' },
            { id: 19, name: 'Oliven', price: 5.20, categoryId: 7, description: 'Marinierte Oliven' },
            { id: 20, name: 'Bruschetta', price: 6.80, categoryId: 7, description: 'Mit Tomaten und Basilikum' }
        ];
        
        this.tables = [
            { 
                id: 1, 
                name: 'Haupttisch', 
                number: 1, 
                seats: 4, 
                parties: [{ id: 1, name: 'Partie 1', customerId: null, orders: [] }], 
                status: 'free' 
            },
            { 
                id: 2, 
                name: 'Fensterplatz', 
                number: 2, 
                seats: 6, 
                parties: [{ id: 1, name: 'Partie 1', customerId: null, orders: [] }], 
                status: 'free' 
            },
            { 
                id: 3, 
                name: 'Ecktisch', 
                number: 3, 
                seats: 2, 
                parties: [{ id: 1, name: 'Partie 1', customerId: null, orders: [] }], 
                status: 'free' 
            },
            { 
                id: 4, 
                name: 'Großer Tisch', 
                number: 4, 
                seats: 8, 
                parties: [
                    { id: 1, name: 'Geburtstagsfeier', customerId: null, orders: [] },
                    { id: 2, name: 'Geschäftsessen', customerId: null, orders: [] }
                ], 
                status: 'free' 
            }
        ];
        
        this.customers = [
            {
                id: 1,
                firstName: 'Max',
                lastName: 'Mustermann',
                email: 'max@example.com',
                phone: '+49 123 456789',
                birthday: '1985-06-15',
                favoriteDrink: 'Pils 0,5l',
                notes: 'Stammgast seit 2020, mag es gesellig',
                totalVisits: 45,
                totalSpent: 1250.50
            },
            {
                id: 2,
                firstName: 'Anna',
                lastName: 'Schmidt',
                email: 'anna.schmidt@email.com',
                phone: '+49 987 654321',
                birthday: '1992-03-22',
                favoriteDrink: 'Mojito',
                notes: 'Vegetarierin, liebt Cocktails',
                totalVisits: 23,
                totalSpent: 890.25
            }
        ];
        
        this.currentView = 'pos';
        this.currentCategory = 1;
        this.currentTable = null;
        this.currentParty = null;
        this.settings = {
            taxRate: 19,
            soundEnabled: true
        };
        
        this.sales = [];
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateTime();
        this.renderCategories();
        this.renderProducts();
        this.renderTables();
        this.renderCustomers();
        this.renderProductsManagement();
        this.renderReports();
        this.populateTableSelectors();
        this.populateCustomerSelectors();
        setInterval(() => this.updateTime(), 1000);
    }
    
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchView(view);
            });
        });
        
        // Settings
        document.getElementById('settingsBtn').addEventListener('click', () => {
            this.openModal('settingsModal');
        });
        
        // Product management
        document.getElementById('addProductBtn').addEventListener('click', () => {
            this.openAddProductModal();
        });
        
        document.getElementById('addCategoryBtn').addEventListener('click', () => {
            this.openModal('addCategoryModal');
        });
        
        // Table management
        document.getElementById('addTableBtn').addEventListener('click', () => {
            this.openAddTableModal();
        });
        
        document.getElementById('addPartyBtn').addEventListener('click', () => {
            this.openAddPartyModal();
        });
        
        // Customer management
        document.getElementById('addCustomerBtn').addEventListener('click', () => {
            this.openAddCustomerModal();
        });
        
        // Order actions
        document.getElementById('clearOrderBtn').addEventListener('click', () => {
            this.clearOrder();
        });
        
        document.getElementById('paymentBtn').addEventListener('click', () => {
            this.openPaymentModal();
        });
        
        // Table selectors
        document.getElementById('tableSelect').addEventListener('change', (e) => {
            this.selectTable(e.target.value);
        });
        
        document.getElementById('partySelect').addEventListener('change', (e) => {
            this.selectParty(e.target.value);
        });
        
        document.getElementById('customerSelect').addEventListener('change', (e) => {
            this.assignCustomerToParty(e.target.value);
        });
        
        // Modal handlers
        this.setupModalHandlers();
        
        // Form handlers
        this.setupFormHandlers();
    }
    
    setupModalHandlers() {
        // Close modals
        document.querySelectorAll('.modal-close, .modal-cancel').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.closeModal(modal.id);
            });
        });
        
        // Close modal on backdrop click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }
    
    setupFormHandlers() {
        // Save settings
        document.getElementById('saveSettingsBtn').addEventListener('click', () => {
            this.saveSettings();
        });
        
        // Save product
        document.getElementById('saveProductBtn').addEventListener('click', () => {
            this.saveProduct();
        });
        
        // Save category
        document.getElementById('saveCategoryBtn').addEventListener('click', () => {
            this.saveCategory();
        });
        
        // Save table
        document.getElementById('saveTableBtn').addEventListener('click', () => {
            this.saveTable();
        });
        
        // Save party
        document.getElementById('savePartyBtn').addEventListener('click', () => {
            this.saveParty();
        });
        
        // Save customer
        document.getElementById('saveCustomerBtn').addEventListener('click', () => {
            this.saveCustomer();
        });
        
        // Payment handlers
        document.querySelectorAll('.payment-method').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectPaymentMethod(e.currentTarget.dataset.method);
            });
        });
        
        document.getElementById('cashReceived').addEventListener('input', () => {
            this.calculateChange();
        });
        
        document.getElementById('completePaymentBtn').addEventListener('click', () => {
            this.completePayment();
        });
    }
    
    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('de-DE');
        document.getElementById('currentTime').textContent = timeString;
    }
    
    switchView(view) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // Update views
        document.querySelectorAll('.view').forEach(v => {
            v.classList.remove('active');
        });
        document.getElementById(`${view}View`).classList.add('active');
        
        this.currentView = view;
        
        // Refresh data for specific views
        if (view === 'reports') {
            this.renderReports();
        } else if (view === 'customers') {
            this.renderCustomers();
        }
    }
    
    renderCategories() {
        const container = document.getElementById('categoriesGrid');
        container.innerHTML = '';
        
        this.categories.forEach(category => {
            const btn = document.createElement('button');
            btn.className = `category-btn ${category.id === this.currentCategory ? 'active' : ''}`;
            btn.style.backgroundColor = category.color;
            btn.textContent = category.name;
            btn.addEventListener('click', () => {
                this.selectCategory(category.id);
            });
            container.appendChild(btn);
        });
    }
    
    selectCategory(categoryId) {
        this.currentCategory = categoryId;
        this.renderCategories();
        this.renderProducts();
        
        const categoryName = this.categories.find(c => c.id === categoryId)?.name || 'Alle';
        document.getElementById('currentCategoryTitle').textContent = categoryName;
    }
    
    renderProducts() {
        const container = document.getElementById('productsGrid');
        container.innerHTML = '';
        
        const filteredProducts = this.currentCategory === 1 
            ? this.products 
            : this.products.filter(p => p.categoryId === this.currentCategory);
        
        filteredProducts.forEach(product => {
            const btn = document.createElement('button');
            btn.className = 'product-btn';
            btn.innerHTML = `
                <div class="product-name">${product.name}</div>
                <div class="product-price">${this.formatCurrency(product.price)}</div>
            `;
            btn.addEventListener('click', () => {
                this.addToOrder(product);
            });
            container.appendChild(btn);
        });
    }
    
    addToOrder(product) {
        if (!this.currentTable || !this.currentParty) {
            this.showNotification('Bitte wählen Sie einen Tisch und eine Partie aus.', 'warning');
            return;
        }
        
        const existingItem = this.currentOrder.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.currentOrder.push({
                ...product,
                quantity: 1
            });
        }
        
        this.renderOrder();
        this.playSound();
    }
    
    renderOrder() {
        const container = document.getElementById('orderItems');
        container.innerHTML = '';
        
        this.currentOrder.forEach(item => {
            const div = document.createElement('div');
            div.className = 'order-item';
            div.innerHTML = `
                <div class="order-item-info">
                    <div class="order-item-name">${item.name}</div>
                    <div class="order-item-price">${this.formatCurrency(item.price)}</div>
                </div>
                <div class="order-item-controls">
                    <button class="quantity-btn" onclick="app.changeQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="app.changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="app.removeFromOrder(${item.id})">×</button>
                </div>
            `;
            container.appendChild(div);
        });
        
        this.updateOrderSummary();
    }
    
    changeQuantity(productId, change) {
        const item = this.currentOrder.find(item => item.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromOrder(productId);
            } else {
                this.renderOrder();
            }
        }
    }
    
    removeFromOrder(productId) {
        this.currentOrder = this.currentOrder.filter(item => item.id !== productId);
        this.renderOrder();
    }
    
    updateOrderSummary() {
        const subtotal = this.currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * (this.settings.taxRate / 100);
        const total = subtotal + tax;
        
        document.getElementById('subtotal').textContent = this.formatCurrency(subtotal);
        document.getElementById('tax').textContent = this.formatCurrency(tax);
        document.getElementById('total').textContent = this.formatCurrency(total);
    }
    
    clearOrder() {
        this.currentOrder = [];
        this.renderOrder();
    }
    
    selectTable(tableId) {
        if (!tableId) {
            this.currentTable = null;
            this.currentParty = null;
            document.getElementById('partySelect').innerHTML = '<option value="">Partie wählen</option>';
            return;
        }
        
        this.currentTable = this.tables.find(t => t.id == tableId);
        this.populatePartySelector();
    }
    
    selectParty(partyId) {
        if (!partyId || !this.currentTable) {
            this.currentParty = null;
            return;
        }
        
        this.currentParty = this.currentTable.parties.find(p => p.id == partyId);
        
        // Load existing order for this party
        if (this.currentParty && this.currentParty.orders.length > 0) {
            this.currentOrder = [...this.currentParty.orders];
            this.renderOrder();
        }
        
        // Update customer selector
        if (this.currentParty && this.currentParty.customerId) {
            document.getElementById('customerSelect').value = this.currentParty.customerId;
        }
    }
    
    populateTableSelectors() {
        const tableSelect = document.getElementById('tableSelect');
        tableSelect.innerHTML = '<option value="">Tisch wählen</option>';
        
        this.tables.forEach(table => {
            const option = document.createElement('option');
            option.value = table.id;
            option.textContent = `${table.name} (${table.number})`;
            tableSelect.appendChild(option);
        });
    }
    
    populatePartySelector() {
        const partySelect = document.getElementById('partySelect');
        partySelect.innerHTML = '<option value="">Partie wählen</option>';
        
        if (this.currentTable) {
            this.currentTable.parties.forEach(party => {
                const option = document.createElement('option');
                option.value = party.id;
                option.textContent = party.name;
                partySelect.appendChild(option);
            });
        }
    }
    
    populateCustomerSelectors() {
        const customerSelect = document.getElementById('customerSelect');
        if (customerSelect) {
            customerSelect.innerHTML = '<option value="">Kunde wählen (optional)</option>';
            
            this.customers.forEach(customer => {
                const option = document.createElement('option');
                option.value = customer.id;
                option.textContent = `${customer.firstName} ${customer.lastName}`;
                customerSelect.appendChild(option);
            });
        }
    }
    
    renderTables() {
        const container = document.getElementById('tablesGrid');
        container.innerHTML = '';
        
        this.tables.forEach(table => {
            const hasOrders = table.parties.some(party => party.orders.length > 0);
            const status = hasOrders ? 'occupied' : 'free';
            
            const div = document.createElement('div');
            div.className = `table-card ${status}`;
            div.innerHTML = `
                <div class="table-header">
                    <div class="table-number">${table.name} (${table.number})</div>
                    <div class="table-status ${status}">${status === 'free' ? 'Frei' : 'Besetzt'}</div>
                </div>
                <div class="table-info">
                    <div>Sitzplätze: ${table.seats}</div>
                    <div>Parteien: ${table.parties.length}</div>
                </div>
                <div class="table-parties">
                    ${table.parties.map(party => {
                        const customer = party.customerId ? this.customers.find(c => c.id === party.customerId) : null;
                        return `
                            <div class="party-info">
                                <span>${party.name}</span>
                                <span>${party.orders.length} Artikel</span>
                                ${customer ? `<small>${customer.firstName} ${customer.lastName}</small>` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="table-actions">
                    <button class="btn btn-primary" onclick="app.selectTableForOrder(${table.id})">
                        <i class="fas fa-plus"></i> Bestellen
                    </button>
                    <button class="btn btn-secondary" onclick="app.editTable(${table.id})">
                        <i class="fas fa-edit"></i> Bearbeiten
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    }
    
    renderCustomers() {
        const container = document.getElementById('customersGrid');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.customers.forEach(customer => {
            const div = document.createElement('div');
            div.className = 'customer-card';
            div.innerHTML = `
                <div class="customer-header">
                    <div class="customer-name">${customer.firstName} ${customer.lastName}</div>
                    <div class="customer-visits">${customer.totalVisits} Besuche</div>
                </div>
                <div class="customer-info">
                    <div><i class="fas fa-envelope"></i> ${customer.email || 'Keine E-Mail'}</div>
                    <div><i class="fas fa-phone"></i> ${customer.phone || 'Keine Telefonnummer'}</div>
                    <div><i class="fas fa-cocktail"></i> ${customer.favoriteDrink || 'Kein Lieblingsgetränk'}</div>
                    <div><i class="fas fa-euro-sign"></i> ${this.formatCurrency(customer.totalSpent)} ausgegeben</div>
                </div>
                ${customer.notes ? `<div class="customer-notes">${customer.notes}</div>` : ''}
                <div class="customer-actions">
                    <button class="btn btn-secondary" onclick="app.editCustomer(${customer.id})">
                        <i class="fas fa-edit"></i> Bearbeiten
                    </button>
                    <button class="btn btn-danger" onclick="app.deleteCustomer(${customer.id})">
                        <i class="fas fa-trash"></i> Löschen
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    }
    
    selectTableForOrder(tableId) {
        this.switchView('pos');
        document.getElementById('tableSelect').value = tableId;
        this.selectTable(tableId);
    }
    
    editTable(tableId) {
        // Implementation for editing tables
        console.log('Edit table:', tableId);
    }
    
    renderProductsManagement() {
        this.renderCategoriesList();
        this.renderProductsList();
    }
    
    renderCategoriesList() {
        const container = document.getElementById('categoriesList');
        container.innerHTML = '';
        
        this.categories.slice(1).forEach(category => { // Skip "Alle" category
            const div = document.createElement('div');
            div.className = 'category-item';
            div.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${category.name}</div>
                </div>
                <div class="item-actions">
                    <button class="btn btn-secondary" onclick="app.editCategory(${category.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger" onclick="app.deleteCategory(${category.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    }
    
    renderProductsList() {
        const container = document.getElementById('productsList');
        container.innerHTML = '';
        
        this.products.forEach(product => {
            const category = this.categories.find(c => c.id === product.categoryId);
            const div = document.createElement('div');
            div.className = 'product-item';
            div.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${product.name}</div>
                    <div class="item-description">${category?.name || 'Unbekannt'} - ${product.description || ''}</div>
                </div>
                <div class="item-price">${this.formatCurrency(product.price)}</div>
                <div class="item-actions">
                    <button class="btn btn-secondary" onclick="app.editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger" onclick="app.deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    }
    
    renderReports() {
        const today = new Date().toDateString();
        const todaySales = this.sales.filter(sale => new Date(sale.date).toDateString() === today);
        
        const totalSales = todaySales.reduce((sum, sale) => sum + sale.total, 0);
        const totalOrders = todaySales.length;
        
        document.getElementById('todaySales').textContent = this.formatCurrency(totalSales);
        document.getElementById('todayOrders').textContent = totalOrders;
        
        // Top products
        const productCounts = {};
        todaySales.forEach(sale => {
            sale.items.forEach(item => {
                productCounts[item.name] = (productCounts[item.name] || 0) + item.quantity;
            });
        });
        
        const topProducts = Object.entries(productCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5);
        
        const topProductsContainer = document.getElementById('topProducts');
        topProductsContainer.innerHTML = topProducts.map(([name, count]) => `
            <div class="report-list-item">
                <span>${name}</span>
                <span>${count}x</span>
            </div>
        `).join('');
        
        // Tables sales
        const tableSales = {};
        todaySales.forEach(sale => {
            const tableKey = `Tisch ${sale.tableNumber}`;
            tableSales[tableKey] = (tableSales[tableKey] || 0) + sale.total;
        });
        
        const tablesSalesContainer = document.getElementById('tablesSales');
        tablesSalesContainer.innerHTML = Object.entries(tableSales)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([table, total]) => `
                <div class="report-list-item">
                    <span>${table}</span>
                    <span>${this.formatCurrency(total)}</span>
                </div>
            `).join('');
    }
    
    // Modal functions
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.add('active');
        
        // Populate form data if needed
        if (modalId === 'settingsModal') {
            document.getElementById('soundEnabled').checked = this.settings.soundEnabled;
            document.getElementById('taxRate').value = this.settings.taxRate;
        }
    }
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.remove('active');
        
        // Reset forms
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
        
        // Reset payment modal
        if (modalId === 'paymentModal') {
            this.resetPaymentModal();
        }
    }
    
    openAddTableModal() {
        this.openModal('addTableModal');
        document.getElementById('tableModalTitle').textContent = 'Tisch hinzufügen';
    }
    
    openAddPartyModal() {
        // Populate table dropdown
        const tableSelect = document.getElementById('partyTableSelect');
        tableSelect.innerHTML = '<option value="">Tisch wählen</option>';
        
        this.tables.forEach(table => {
            const option = document.createElement('option');
            option.value = table.id;
            option.textContent = `${table.name} (${table.number})`;
            tableSelect.appendChild(option);
        });
        
        // Populate customer dropdown
        const customerSelect = document.getElementById('partyCustomerSelect');
        customerSelect.innerHTML = '<option value="">Kein Stammkunde</option>';
        
        this.customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = `${customer.firstName} ${customer.lastName}`;
            customerSelect.appendChild(option);
        });
        
        this.openModal('addPartyModal');
    }
    
    openAddCustomerModal() {
        this.openModal('addCustomerModal');
        document.getElementById('customerModalTitle').textContent = 'Stammkunde hinzufügen';
    }
    
    openAddProductModal() {
        // Populate category dropdown
        const categorySelect = document.getElementById('productCategory');
        categorySelect.innerHTML = '<option value="">Kategorie wählen</option>';
        
        this.categories.slice(1).forEach(category => { // Skip "Alle" category
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            categorySelect.appendChild(option);
        });
        
        this.openModal('addProductModal');
    }
    
    openPaymentModal() {
        if (this.currentOrder.length === 0) {
            this.showNotification('Keine Artikel in der Bestellung.', 'warning');
            return;
        }
        
        const total = this.calculateOrderTotal();
        document.getElementById('paymentTotal').textContent = this.formatCurrency(total);
        this.openModal('paymentModal');
    }
    
    assignCustomerToParty(customerId) {
        if (this.currentParty && customerId) {
            this.currentParty.customerId = parseInt(customerId);
            this.renderTables();
            const customer = this.customers.find(c => c.id === parseInt(customerId));
            if (customer) {
                this.showNotification(`${customer.firstName} ${customer.lastName} wurde der Partie zugewiesen.`, 'success');
            }
        }
    }
    
    // Form save functions
    saveSettings() {
        this.settings.soundEnabled = document.getElementById('soundEnabled').checked;
        this.settings.taxRate = parseFloat(document.getElementById('taxRate').value);
        
        this.updateOrderSummary();
        this.closeModal('settingsModal');
        this.showNotification('Einstellungen gespeichert.', 'success');
    }
    
    saveProduct() {
        const name = document.getElementById('productName').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const categoryId = parseInt(document.getElementById('productCategory').value);
        const description = document.getElementById('productDescription').value;
        
        if (!name || !price || !categoryId) {
            this.showNotification('Bitte füllen Sie alle Pflichtfelder aus.', 'error');
            return;
        }
        
        const newProduct = {
            id: Math.max(...this.products.map(p => p.id)) + 1,
            name,
            price,
            categoryId,
            description
        };
        
        this.products.push(newProduct);
        this.renderProducts();
        this.renderProductsManagement();
        this.closeModal('addProductModal');
        this.showNotification('Artikel erfolgreich hinzugefügt.', 'success');
    }
    
    saveCategory() {
        const name = document.getElementById('categoryName').value;
        const color = document.getElementById('categoryColor').value;
        
        if (!name) {
            this.showNotification('Bitte geben Sie einen Namen ein.', 'error');
            return;
        }
        
        const newCategory = {
            id: Math.max(...this.categories.map(c => c.id)) + 1,
            name,
            color
        };
        
        this.categories.push(newCategory);
        this.renderCategories();
        this.renderProductsManagement();
        this.closeModal('addCategoryModal');
        this.showNotification('Kategorie erfolgreich hinzugefügt.', 'success');
    }
    
    saveTable() {
        const name = document.getElementById('tableName').value;
        const number = parseInt(document.getElementById('tableNumber').value);
        const seats = parseInt(document.getElementById('tableSeats').value);
        const partiesCount = parseInt(document.getElementById('tableParties').value);
        
        if (!name || !number || !seats || !partiesCount) {
            this.showNotification('Bitte füllen Sie alle Felder aus.', 'error');
            return;
        }
        
        // Check if table number already exists
        if (this.tables.some(t => t.number === number)) {
            this.showNotification('Tischnummer bereits vergeben.', 'error');
            return;
        }
        
        const parties = [];
        for (let i = 1; i <= partiesCount; i++) {
            parties.push({
                id: i,
                name: `Partie ${i}`,
                customerId: null,
                orders: []
            });
        }
        
        const newTable = {
            id: Math.max(...this.tables.map(t => t.id)) + 1,
            name,
            number,
            seats,
            parties,
            status: 'free'
        };
        
        this.tables.push(newTable);
        this.renderTables();
        this.populateTableSelectors();
        this.closeModal('addTableModal');
        this.showNotification('Tisch erfolgreich hinzugefügt.', 'success');
    }
    
    saveParty() {
        const tableId = parseInt(document.getElementById('partyTableSelect').value);
        const partyName = document.getElementById('partyName').value;
        const customerId = document.getElementById('partyCustomerSelect').value;
        
        if (!tableId || !partyName) {
            this.showNotification('Bitte füllen Sie alle Pflichtfelder aus.', 'error');
            return;
        }
        
        const table = this.tables.find(t => t.id === tableId);
        if (!table) {
            this.showNotification('Tisch nicht gefunden.', 'error');
            return;
        }
        
        const newParty = {
            id: Math.max(...table.parties.map(p => p.id), 0) + 1,
            name: partyName,
            customerId: customerId ? parseInt(customerId) : null,
            orders: []
        };
        
        table.parties.push(newParty);
        this.renderTables();
        this.populateTableSelectors();
        this.closeModal('addPartyModal');
        this.showNotification('Partie erfolgreich hinzugefügt.', 'success');
    }
    
    saveCustomer() {
        const firstName = document.getElementById('customerFirstName').value;
        const lastName = document.getElementById('customerLastName').value;
        const email = document.getElementById('customerEmail').value;
        const phone = document.getElementById('customerPhone').value;
        const birthday = document.getElementById('customerBirthday').value;
        const favoriteDrink = document.getElementById('customerFavoriteDrink').value;
        const notes = document.getElementById('customerNotes').value;
        
        if (!firstName || !lastName) {
            this.showNotification('Vor- und Nachname sind Pflichtfelder.', 'error');
            return;
        }
        
        const newCustomer = {
            id: Math.max(...this.customers.map(c => c.id), 0) + 1,
            firstName,
            lastName,
            email,
            phone,
            birthday,
            favoriteDrink,
            notes,
            totalVisits: 0,
            totalSpent: 0
        };
        
        this.customers.push(newCustomer);
        this.renderCustomers();
        this.populateCustomerSelectors();
        this.closeModal('addCustomerModal');
        this.showNotification('Stammkunde erfolgreich hinzugefügt.', 'success');
    }
    
    // Payment functions
    selectPaymentMethod(method) {
        document.querySelectorAll('.payment-method').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelector(`[data-method="${method}"]`).classList.add('selected');
        
        const cashPayment = document.getElementById('cashPayment');
        if (method === 'cash' || method === 'mixed') {
            cashPayment.style.display = 'block';
        } else {
            cashPayment.style.display = 'none';
        }
        
        this.selectedPaymentMethod = method;
    }
    
    calculateChange() {
        const total = this.calculateOrderTotal();
        const received = parseFloat(document.getElementById('cashReceived').value) || 0;
        const change = received - total;
        
        document.getElementById('changeAmount').textContent = this.formatCurrency(Math.max(0, change));
    }
    
    completePayment() {
        if (!this.selectedPaymentMethod) {
            this.showNotification('Bitte wählen Sie eine Zahlungsmethode.', 'warning');
            return;
        }
        
        const total = this.calculateOrderTotal();
        
        if (this.selectedPaymentMethod === 'cash' || this.selectedPaymentMethod === 'mixed') {
            const received = parseFloat(document.getElementById('cashReceived').value) || 0;
            if (received < total) {
                this.showNotification('Erhaltener Betrag ist zu gering.', 'error');
                return;
            }
        }
        
        // Create sale record
        const sale = {
            id: Date.now(),
            date: new Date().toISOString(),
            tableNumber: this.currentTable.number,
            partyName: this.currentParty.name,
            items: [...this.currentOrder],
            subtotal: this.calculateSubtotal(),
            tax: this.calculateTax(),
            total: total,
            paymentMethod: this.selectedPaymentMethod
        };
        
        this.sales.push(sale);
        
        // Update table status
        this.currentParty.orders = [...this.currentOrder];
        
        // Clear current order
        this.clearOrder();
        
        this.closeModal('paymentModal');
        this.showNotification('Zahlung erfolgreich abgeschlossen.', 'success');
        
        // Update displays
        this.renderTables();
        this.renderReports();
    }
    
    resetPaymentModal() {
        this.selectedPaymentMethod = null;
        document.querySelectorAll('.payment-method').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.getElementById('cashPayment').style.display = 'none';
        document.getElementById('cashReceived').value = '';
        document.getElementById('changeAmount').textContent = '0,00 €';
    }
    
    // Utility functions
    calculateOrderTotal() {
        const subtotal = this.calculateSubtotal();
        const tax = this.calculateTax();
        return subtotal + tax;
    }
    
    calculateSubtotal() {
        return this.currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    calculateTax() {
        return this.calculateSubtotal() * (this.settings.taxRate / 100);
    }
    
    formatCurrency(amount) {
        return new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(amount);
    }
    
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    playSound() {
        if (this.settings.soundEnabled) {
            // Create a simple beep sound
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        }
    }
    
    // Edit functions
    editProduct(productId) {
        console.log('Edit product:', productId);
        // TODO: Implement product editing
    }
    
    editCategory(categoryId) {
        console.log('Edit category:', categoryId);
        // TODO: Implement category editing
    }
    
    deleteProduct(productId) {
        if (confirm('Sind Sie sicher, dass Sie diesen Artikel löschen möchten?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.renderProducts();
            this.renderProductsManagement();
            this.showNotification('Artikel gelöscht.', 'success');
        }
    }
    
    deleteCategory(categoryId) {
        // Check if category has products
        const hasProducts = this.products.some(p => p.categoryId === categoryId);
        if (hasProducts) {
            this.showNotification('Kategorie kann nicht gelöscht werden - sie enthält noch Artikel.', 'error');
            return;
        }
        
        if (confirm('Sind Sie sicher, dass Sie diese Kategorie löschen möchten?')) {
            this.categories = this.categories.filter(c => c.id !== categoryId);
            this.renderCategories();
            this.renderProductsManagement();
            this.showNotification('Kategorie gelöscht.', 'success');
        }
    }
    
    // Customer management functions
    editCustomer(customerId) {
        console.log('Edit customer:', customerId);
        // TODO: Implement customer editing
    }
    
    deleteCustomer(customerId) {
        // Check if customer is assigned to any party
        const isAssigned = this.tables.some(table => 
            table.parties.some(party => party.customerId === customerId)
        );
        
        if (isAssigned) {
            this.showNotification('Kunde kann nicht gelöscht werden - er ist einer Partie zugewiesen.', 'error');
            return;
        }
        
        if (confirm('Sind Sie sicher, dass Sie diesen Stammkunden löschen möchten?')) {
            this.customers = this.customers.filter(c => c.id !== customerId);
            this.renderCustomers();
            this.populateCustomerSelectors();
            this.showNotification('Stammkunde gelöscht.', 'success');
        }
    }
}

// Initialize the application
const app = new BarPOSSystem();

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape key closes modals
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            app.closeModal(activeModal.id);
        }
    }
    
    // Ctrl/Cmd + 1-5 for navigation
    if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        const views = ['pos', 'tables', 'customers', 'products', 'reports'];
        const viewIndex = parseInt(e.key) - 1;
        if (views[viewIndex]) {
            app.switchView(views[viewIndex]);
        }
    }
});

// Prevent zoom on mobile
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
});

// Add service worker for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}