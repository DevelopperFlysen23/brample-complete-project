// js/api.js - Client API pour communiquer avec le backend
class BrampleAPI {
    constructor() {
        this.baseURL = 'http://localhost:3000/api';
    }

    async testConnection() {
        try {
            const response = await fetch(`${this.baseURL}/test`);
            return await response.json();
        } catch (error) {
            console.error('❌ Backend non connecté:', error);
            return null;
        }
    }

    async getDemandes() {
        try {
            const response = await fetch(`${this.baseURL}/demandes`);
            return await response.json();
        } catch (error) {
            console.error('Erreur récupération demandes:', error);
            return [];
        }
    }

    async getStats() {
        try {
            const response = await fetch(`${this.baseURL}/stats`);
            return await response.json();
        } catch (error) {
            console.error('Erreur récupération stats:', error);
            return { total: 0, enCours: 0, terminees: 0 };
        }
    }
}

const brampleAPI = new BrampleAPI();
