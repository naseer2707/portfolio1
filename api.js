/**
 * API Module - Handles backend communication
 */

const API = {
    baseUrl: 'http://localhost:3000/api',

    async getProjects() {
        try {
            const res = await fetch(`${this.baseUrl}/projects`);
            if (!res.ok) throw new Error('Failed to fetch');
            return await res.json();
        } catch (err) {
            console.warn('API unavailable, using fallback');
            throw err;
        }
    },

    async getProject(id) {
        const res = await fetch(`${this.baseUrl}/projects/${id}`);
        if (!res.ok) throw new Error('Project not found');
        return await res.json();
    },

    async submitContact(data) {
        const res = await fetch(`${this.baseUrl}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Submission failed');
        return await res.json();
    }
};
