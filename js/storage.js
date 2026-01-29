export const KEYS = {
    USERS: 'crudzaso_ideahub_users',
    IDEAS: 'crudzaso_ideahub_ideas',
    SESSION: 'crudzaso_ideahub_session'
};

export const storage = {
    // Retorna el dato o un valor por defecto (array por defecto para colecciones)
    get: (key, defaultValue = []) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    },

    set: (key, data) => {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // Método específico para sesión (retorna null si no existe)
    getSession: () => {
        const session = localStorage.getItem(KEYS.SESSION);
        return session ? JSON.parse(session) : null;
    },

    // Limpiar sesión (Utility para el Logout)
    clearSession: () => {
        localStorage.removeItem(KEYS.SESSION);
    },

    // Inicialización de datos semilla
    init() {
        if (!localStorage.getItem(KEYS.USERS)) {
            const defaultUsers = [
                { id: 1, name: "Admin", email: "admin@crudzaso.com", password: "admin", role: "admin" }
            ];
            this.set(KEYS.USERS, defaultUsers);
        }
        
        // Inicializar ideas vacío si no existe
        if (!localStorage.getItem(KEYS.IDEAS)) {
            this.set(KEYS.IDEAS, []);
        }
    }
};

// Se ejecuta una sola vez al cargar la app
storage.init();