import { storage, KEYS } from './storage.js';

document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");
    const errorDiv = document.getElementById("errorMessage");

    // Función auxiliar para mostrar errores elegantes
    const showError = (message) => {
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.classList.remove("d-none");
            // Scroll suave hacia el error si es necesario
            errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            alert(message);
        }
    };

    // --- REGISTRO ---
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;
            const confirm = document.getElementById("confirmPassword").value;
            const role = document.getElementById("role").value;

            // 1. Validar contraseñas
            if (password !== confirm) {
                showError("Passwords do not match");
                return;
            }

            const users = storage.get(KEYS.USERS);
            
            // 2. Validar si el email ya existe (Mejora Crítica)
            if (users.some(u => u.email === email)) {
                showError("This email is already registered");
                return;
            }

            // 3. Crear usuario
            const newUser = {
                id: Date.now(), // ID único basado en tiempo
                name,
                email,
                password,
                role
            };

            users.push(newUser);
            storage.set(KEYS.USERS, users);
            
            // Redirigir con éxito (usamos un pequeño truco para avisar al login)
            window.location.href = "index.html?registered=true";
        });
    }

    // --- LOGIN ---
    if (loginForm) {
        // Verificar si viene de un registro exitoso
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('registered')) {
            const successDiv = document.createElement('div');
            successDiv.className = "alert alert-success py-2 mb-3";
            successDiv.textContent = "Registration successful! Please log in.";
            loginForm.prepend(successDiv);
        }

        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;

            const users = storage.get(KEYS.USERS);
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Sesión segura
                storage.set(KEYS.SESSION, { 
                    id: user.id, 
                    name: user.name, 
                    email: user.email 
                });
                window.location.href = "ideas.html"; // Redirigir al feed
            } else {
                showError("Invalid email or password");
            }
        });
    }
});

