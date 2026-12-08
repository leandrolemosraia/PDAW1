// SDK modular carregado direto da CDN (a versão deve ser igual em todos os imports)
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

// A apiKey não é senha: ela só identifica o projeto.
// Quem protege os dados são as regras (firestore.rules).
const firebaseConfig = {
    apiKey: "AIzaSyDtRfN0ltE-XO-K1i2X79U-kVtj4qjEoDw",
    authDomain: "pdaw1-49beb.firebaseapp.com",
    projectId: "pdaw1-49beb",
    storageBucket: "pdaw1-49beb.firebasestorage.app",
    messagingSenderId: "1008974941882",
    appId: "1:1008974941882:web:e42a367ee169bff8d97c83"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
