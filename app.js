const SUPABASE_URL = "https://gglltmvtzrmonfwsgsgb.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_ikEDWbUZQ1iI2cD6ux1fgQ_z85UYaLo";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// State Management
const state = {
    currentPage: 'home',
    members: JSON.parse(localStorage.getItem('coop_members') || '[]'),
    stocks: JSON.parse(localStorage.getItem('coop_stocks') || '[]'),
    transactions: JSON.parse(localStorage.getItem('coop_transactions') || '[]')
};

// Router
const router = {
    navigate: (page) => {
        state.currentPage = page;
        render();
        updateNav();
    }
};

function updateNav() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.page === state.currentPage) {
            btn.classList.add('text-emerald-600', 'font-bold');
            btn.classList.remove('text-gray-500');
        } else {
            btn.classList.remove('text-emerald-600', 'font-bold');
            btn.classList.add('text-gray-500');
        }
    });
}

// Views
const views = {
    home: () => `
        <div class="space-y-6">
            <section class="bg-white p-6 rounded-2xl card-shadow border-l-4 border-emerald-500">
                <h2 class="text-gray-500 text-sm font-medium">Stock Total Collecté</h2>
                <div class="flex items-baseline gap-2 mt-1">
                    <span class="text-3xl font-bold">${state.stocks.reduce((acc, s) => acc + Number(s.quantity), 0)}</span>
                    <span class="text-gray-500">kg</span>
                </div>
                <div class="mt-4 flex gap-2">
                    <span class="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">Cacao: 65%</span>
                    <span class="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">Anacarde: 35%</span>
                </div>
            </section>

            <div class="grid grid-cols-2 gap-4">
                <div class="bg-white p-4 rounded-xl card-shadow flex flex-col items-center text-center">
                    <div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2">
                        <i data-lucide="users"></i>
                    </div>
                    <span class="text-xl font-bold">${state.members.length}</span>
                    <span class="text-xs text-gray-500">Membres Actifs</span>
                </div>
                <div class="bg-white p-4 rounded-xl card-shadow flex flex-col items-center text-center">
                    <div class="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-2">
                        <i data-lucide="trending-up"></i>
                    </div>
                    <span class="text-xl font-bold">1.2M</span>
                    <span class="text-xs text-gray-500">Chiffre d'Affaires (CFA)</span>
                </div>
            </div>

            <section class="space-y-3">
                <h3 class="font-bold text-lg">Actions Rapides</h3>
                <button onclick="router.navigate('add-stock')" class="w-full bg-emerald-600 text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2">
                    <i data-lucide="plus-circle"></i> Enregistrer une Récolte
                </button>
                <button class="w-full bg-white border border-emerald-600 text-emerald-600 p-4 rounded-xl font-semibold flex items-center justify-center gap-2">
                    <i data-lucide="shopping-cart"></i> Vente B2B (Export)
                </button>
            </section>
        </div>
    `,

    members: () => `
        <div class="space-y-4">
            <div class="flex justify-between items-center">
                <h2 class="text-xl font-bold">Membres</h2>
                <button onclick="showAddMember()" class="bg-emerald-600 text-white p-2 rounded-lg">
                    <i data-lucide="user-plus" class="w-5 h-5"></i>
                </button>
            </div>
            <div class="space-y-3">
                ${state.members.length === 0 ? '<p class="text-center text-gray-500 py-10">Aucun membre enregistré.</p>' : 
                    state.members.map(m => `
                    <div class="bg-white p-4 rounded-xl card-shadow flex justify-between items-center">
                        <div>
                            <h4 class="font-bold">${m.name}</h4>
                            <p class="text-xs text-gray-500">${m.location} • ${m.crop}</p>
                        </div>
                        <span class="px-2 py-1 bg-green-100 text-green-700 text-[10px] rounded-full uppercase font-bold">À jour</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    stocks: () => `
        <div class="space-y-4">
            <h2 class="text-xl font-bold">Inventaire Collectif</h2>
            <div class="bg-white rounded-xl overflow-hidden card-shadow">
                <table class="w-full text-left">
                    <thead class="bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                            <th class="p-3">Produit</th>
                            <th class="p-3 text-right">Quantité</th>
                            <th class="p-3 text-right">Qualité</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${state.stocks.length === 0 ? '<tr><td colspan="3" class="p-6 text-center text-gray-400">Vide</td></tr>' : 
                            state.stocks.map(s => `
                            <tr>
                                <td class="p-3 font-medium">${s.crop}</td>
                                <td class="p-3 text-right">${s.quantity} kg</td>
                                <td class="p-3 text-right"><span class="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded">${s.grade}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,

    finance: () => `
        <div class="space-y-6">
            <div class="bg-gradient-to-br from-emerald-600 to-teal-700 p-6 rounded-2xl text-white shadow-lg">
                <p class="opacity-80 text-sm">Fonds de Solidarité</p>
                <h2 class="text-3xl font-bold mt-1">450,000 <span class="text-lg">CFA</span></h2>
                <div class="mt-6 flex justify-between border-t border-white/20 pt-4">
                    <div>
                        <p class="text-[10px] opacity-70 uppercase">Épargne Totale</p>
                        <p class="font-bold">2.1M CFA</p>
                    </div>
                    <div>
                        <p class="text-[10px] opacity-70 uppercase">Crédits en cours</p>
                        <p class="font-bold">850k CFA</p>
                    </div>
                </div>
            </div>
            
            <div class="space-y-3">
                <h3 class="font-bold">Services</h3>
                <div class="grid grid-cols-2 gap-3">
                    <button class="bg-white p-4 rounded-xl border border-gray-100 flex flex-col items-center gap-2">
                        <i data-lucide="piggy-bank" class="text-emerald-600"></i>
                        <span class="text-sm">Cotisations</span>
                    </button>
                    <button class="bg-white p-4 rounded-xl border border-gray-100 flex flex-col items-center gap-2">
                        <i data-lucide="hand-coins" class="text-blue-600"></i>
                        <span class="text-sm">Demander Crédit</span>
                    </button>
                </div>
            </div>
        </div>
    `,

    'add-stock': () => `
        <div class="space-y-4">
            <button onclick="router.navigate('home')" class="text-emerald-600 flex items-center gap-1">
                <i data-lucide="arrow-left" class="w-4 h-4"></i> Retour
            </button>
            <h2 class="text-xl font-bold">Nouvelle Collecte</h2>
            <form onsubmit="handleStockSubmit(event)" class="bg-white p-6 rounded-2xl card-shadow space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700">Membre</label>
                    <select id="stock_member" class="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl" required>
                        ${state.members.map(m => `<option value="${m.name}">${m.name}</option>`).join('') || '<option disabled>Aucun membre</option>'}
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Produit</label>
                    <select id="stock_crop" class="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl">
                        <option>Cacao</option>
                        <option>Café</option>
                        <option>Anacarde</option>
                        <option>Hévéa</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Poids (kg)</label>
                    <input type="number" id="stock_qty" class="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl" placeholder="Ex: 50" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Qualité</label>
                    <select id="stock_grade" class="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl">
                        <option>Grade A (Premium)</option>
                        <option>Grade B</option>
                        <option>Grade C</option>
                    </select>
                </div>
                <button type="submit" class="w-full bg-emerald-600 text-white p-4 rounded-xl font-bold mt-4">Enregistrer</button>
            </form>
        </div>
    `
};

// Handlers
function showAddMember() {
    const name = prompt("Nom complet du membre :");
    const location = prompt("Localité/Village :");
    const crop = prompt("Culture principale (Cacao, Café, etc.) :");
    
    if (name && location) {
        const newMember = { id: Date.now(), name, location, crop };
        state.members.push(newMember);
        localStorage.setItem('coop_members', JSON.stringify(state.members));
        render();
        syncToSupabase('members', newMember);
    }
}

function handleStockSubmit(e) {
    e.preventDefault();
    const newStock = {
        id: Date.now(),
        member: document.getElementById('stock_member').value,
        crop: document.getElementById('stock_crop').value,
        quantity: document.getElementById('stock_qty').value,
        grade: document.getElementById('stock_grade').value,
        date: new Date().toISOString()
    };
    
    state.stocks.push(newStock);
    localStorage.setItem('coop_stocks', JSON.stringify(state.stocks));
    syncToSupabase('stocks', newStock);
    router.navigate('stocks');
}

async function syncToSupabase(table, data) {
    try {
        const { error } = await supabase.from(table).insert([data]);
        if (error) throw error;
        console.log(`Synced to ${table}`);
    } catch (err) {
        console.warn("Offline mode: Data saved locally only.", err.message);
    }
}

function render() {
    const app = document.getElementById('app');
    const viewFn = views[state.currentPage] || views.home;
    app.innerHTML = viewFn();
    lucide.createIcons();
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    render();
    updateNav();
    
    document.getElementById('syncBtn').addEventListener('click', async () => {
        const btn = document.getElementById('syncBtn');
        btn.classList.add('animate-spin');
        // Simulate sync
        setTimeout(() => {
            btn.classList.remove('animate-spin');
            alert("Données synchronisées avec le serveur central.");
        }, 1500);
    });
});