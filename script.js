// ===== Simulazione login/registrazione =====
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const welcomeDiv = document.getElementById('welcome');
const userNameSpan = document.getElementById('user-name');

const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');

const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn');

showRegister.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
});

showLogin.addEventListener('click', () => {
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});

registerBtn.addEventListener('click', () => {
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    if(username && password){
        let users = JSON.parse(localStorage.getItem('users')) || [];
        if(users.find(u => u.username === username)){
            showPopup('Username già esistente!');
        } else {
            users.push({username, password});
            localStorage.setItem('users', JSON.stringify(users));
            showPopup('Registrazione avvenuta con successo!');
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        }
    } else {
        showPopup('Compila tutti i campi!');
    }
});

loginBtn.addEventListener('click', () => {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username && u.password === password);
    if(user){
        loginForm.classList.add('hidden');
        welcomeDiv.classList.remove('hidden');
        userNameSpan.textContent = username;
        showPopup('Login effettuato!');
    } else {
        showPopup('Username o password errati!');
    }
});

logoutBtn.addEventListener('click', () => {
    welcomeDiv.classList.add('hidden');
    loginForm.classList.remove('hidden');
    showPopup('Logout effettuato!');
});

// ===== Popup =====
const popupDiv = document.getElementById('popup');
function showPopup(message){
    popupDiv.textContent = message;
    popupDiv.classList.remove('hidden');
    setTimeout(() => popupDiv.classList.add('hidden'), 3000);
}

// ===== SCP "infinito" =====
const scpList = document.getElementById('scp-list');
const caricaPiuBtn = document.getElementById('carica-piu');

function generaSCP(num=5){
    const tipi = ['Euclid','Keter','Safe','Thaumiel','Neutralized'];
    const descrizioni = [
        'Fenomeno anomalo di natura sconosciuta.',
        'Oggetto altamente pericoloso, gestire con cautela.',
        'Anomalia contenuta con procedure standard.',
        'Soggetto con capacità straordinarie a supporto della Fondazione.',
        'Soggetto neutralizzato e non più attivo.'
    ];
    for(let i=0; i<num; i++){
        const id = Math.floor(Math.random()*9999);
        const tipo = tipi[Math.floor(Math.random()*tipi.length)];
        const desc = descrizioni[Math.floor(Math.random()*descrizioni.length)];
        const div = document.createElement('div');
        div.className = 'scp-item';
        div.innerHTML = `<h3>SCP-${id}</h3><p>Classe: ${tipo}</p><p>${desc}</p>`;
        scpList.appendChild(div);
    }
}

caricaPiuBtn.addEventListener('click', () => generaSCP());

// Carica i primi SCP
generaSCP(10);

// ===== Notifiche automatiche =====
const notificheDiv = document.getElementById('notifiche');
const messaggi = [
    'Nuovo SCP registrato: SCP-2742.',
    'Allerta livello Keter in zona 19.',
    'Emergenza contenimento: SCP-███ sfuggito.',
    'Aggiornamento archivio SCP completato.',
    'Notifica importante: procedura di sicurezza aggiornata.'
];

function generaNotifica(){
    const msg = messaggi[Math.floor(Math.random()*messaggi.length)];
    const div = document.createElement('div');
    div.className = 'notifica';
    div.textContent = msg;
    notificheDiv.prepend(div);
    setTimeout(() => div.remove(), 5000);
}

// Ogni 10 secondi una notifica
setInterval(generaNotifica, 10000);
