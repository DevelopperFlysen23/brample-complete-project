// dashboard.js - Version corrigée avec la vraie API
console.log("📊 dashboard.js chargé");

// ==================== API RÉELLE ====================

async function loadRealData() {
    console.log('🔄 Chargement des données depuis PostgreSQL...');
    
    try {
        // Tester la connexion à l'API réelle
        const testResponse = await fetch('http://localhost:3000/api/test');
        if (!testResponse.ok) {
            console.log('❌ API non disponible');
            return;
        }

        console.log('✅ Backend connecté');
        
        // Mettre à jour les stats
        const statsResponse = await fetch('http://localhost:3000/api/stats');
        if (statsResponse.ok) {
            const stats = await statsResponse.json();
            updateDashboardStats(stats);
        }
        
        // Mettre à jour l'activité
        const demandesResponse = await fetch('http://localhost:3000/api/demandes');
        if (demandesResponse.ok) {
            const demandes = await demandesResponse.json();
            updateRecentActivity(demandes);
        }
        
    } catch (error) {
        console.log('❌ Erreur de connexion:', error);
    }
}

function updateDashboardStats(stats) {
    try {
        // Essayer différents sélecteurs possibles
        const totalElement = document.getElementById('total-demandes') || 
                           document.querySelector('[data-stat="total"]') ||
                           document.querySelector('.total-demandes');
        
        const enCoursElement = document.getElementById('en-cours') || 
                             document.querySelector('[data-stat="en_cours"]') ||
                             document.querySelector('.en-cours');
        
        const termineesElement = document.getElementById('terminees') || 
                               document.querySelector('[data-stat="terminees"]') ||
                               document.querySelector('.terminees');
        
        if (totalElement) totalElement.textContent = stats.total || 0;
        if (enCoursElement) enCoursElement.textContent = stats.enCours || 0;
        if (termineesElement) termineesElement.textContent = stats.terminees || 0;
        
    } catch (error) {
        console.log('Éléments stats non trouvés sur cette page');
    }
}

function updateRecentActivity(demandes) {
    // Chercher différents conteneurs possibles
    const containers = [
        document.querySelector('.divide-y.divide-gray-200'),
        document.querySelector('[data-activity="recent"]'),
        document.getElementById('recent-activity')
    ];
    
    const container = containers.find(el => el !== null);
    if (!container) return;
    
    let html = '';
    demandes.slice(0, 2).forEach(demande => {
        html += `
            <div class="px-6 py-4 flex items-center justify-between">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <span class="text-white text-sm">!</span>
                    </div>
                    <div class="ml-3">
                        <p class="text-sm font-medium text-gray-900">${demande.numero}</p>
                        <p class="text-sm text-gray-500">${demande.titre}</p>
                    </div>
                </div>
                <span class="text-sm text-gray-500">${new Date(demande.created_at).toLocaleDateString('fr-FR')}</span>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Gestion du menu mobile
function setupMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    if (mobileMenuButton && sidebar && sidebarOverlay) {
        mobileMenuButton.addEventListener('click', function() {
            sidebar.classList.toggle('-translate-x-full');
            sidebarOverlay.classList.toggle('hidden');
        });

        sidebarOverlay.addEventListener('click', function() {
            sidebar.classList.add('-translate-x-full');
            sidebarOverlay.classList.add('hidden');
        });
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    console.log("🚀 Dashboard initialisé");
    
    // Configurer le menu mobile
    setupMobileMenu();
    
    // Charger les données réelles
    loadRealData();
    
    // Recharger toutes les 30 secondes
    setInterval(loadRealData, 30000);
});

// Fonction utilitaire pour formater les dates
function formaterDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit', 
        year: 'numeric'
    });
}