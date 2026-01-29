export const UI = {
    /**
     * Genera el HTML de una tarjeta de idea
     */
    createIdeaCard: (idea, currentUserId) => {
        const isOwner = String(idea.authorId) === String(currentUserId);
        const date = new Date(idea.createdAt).toLocaleDateString();

        return `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="formulario h-100 d-flex flex-column shadow-sm">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <span class="badge rounded-pill bg-dark border border-secondary text-info">
                            ${idea.category.toUpperCase()}
                        </span>
                        <small class="text-muted" style="font-size: 0.7rem;">${date}</small>
                    </div>
                    
                    <p class="text-light mb-4 flex-grow-1" style="line-height: 1.6;">
                        "${idea.description}"
                    </p>

                    <div class="mt-auto pt-3 border-top border-secondary d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center">
                            <div class="avatar-mini me-2">${idea.authorName.charAt(0)}</div>
                            <span class="small text-secondary">by ${idea.authorName}</span>
                        </div>
                        
                        ${isOwner ? `
                            <button class="btn btn-sm btn-outline-danger border-0 delete-btn" data-id="${idea.id}">
                                🗑️ Delete
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza una lista de ideas en un contenedor específico
     */
    renderIdeas: (ideas, containerId, currentUserId) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (ideas.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <p class="text-secondary h5">No ideas found in this orbit...</p>
                </div>`;
            return;
        }

        container.innerHTML = ideas
            .map(idea => UI.createIdeaCard(idea, currentUserId))
            .join('');
    },

    /**
     * Inicializa los avatares con las iniciales del usuario
     */
    initAvatar: (name) => {
        const avatars = document.querySelectorAll('#avatar, #profileAvatar');
        if (!name) return;
        
        const initial = name.charAt(0).toUpperCase();
        avatars.forEach(avatar => {
            avatar.textContent = initial;
            // Color aleatorio sutil basado en la inicial
            const colors = ['#0dcaf0', '#6610f2', '#fd7e14', '#20c997'];
            const charCode = initial.charCodeAt(0);
            avatar.style.backgroundColor = 'white';
            avatar.style.color = 'black';
        });
    }
};

// Auto-ejecución para el avatar si hay sesión
import { storage } from './storage.js';
const session = storage.getSession();
if (session) {
    document.addEventListener('DOMContentLoaded', () => UI.initAvatar(session.name));
}