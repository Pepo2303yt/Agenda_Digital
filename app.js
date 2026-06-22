import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc, updateDoc, serverTimestamp, query, where } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBOKMAxu2mu1Amn8ox-WSIEp5_owWUJ5jM",
    authDomain: "agenda-digital-18c2d.firebaseapp.com",
    projectId: "agenda-digital-18c2d",
    storageBucket: "agenda-digital-18c2d.firebasestorage.app",
    messagingSenderId: "1046947791318",
    appId: "1:1046947791318:web:e107421552b1272f6ca477",
    measurementId: "G-EQJ11KW0LW"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.getElementById('btnNovo').addEventListener('click', () => {
    document.getElementById('formContainer').style.display = 'block';
    document.getElementById('editId').value = ""; // Limpa ID para novo cadastro
});

document.getElementById('btnCancelar').addEventListener('click', () => {
    document.getElementById('formContainer').style.display = 'none';
});

document.getElementById('btnSalvar').addEventListener('click', async () => {
    const id = document.getElementById('editId').value;
    const dados = {
        nome: document.getElementById('nome').value,
        telefone: document.getElementById('telefone').value,
        email: document.getElementById('email').value,
        aniversario: document.getElementById('aniversario').value,
        dtContato: serverTimestamp()
    };

    try {
        if (id) {
            await updateDoc(doc(db, "contatos", id), dados);
        } else {
            await addDoc(collection(db, "contatos"), dados);
        }
        location.reload();
    } catch (error) {
        console.error("Erro ao salvar: ", error);
    }
});

window.excluirContato = async (id) => {
    if (confirm("Deseja realmente excluir este contato?")) {
        await deleteDoc(doc(db, "contatos", id));
        location.reload();
    }
};

window.editarContato = (id, nome, tel, email, aniv) => {
    document.getElementById('editId').value = id;
    document.getElementById('nome').value = nome;
    document.getElementById('telefone').value = tel;
    document.getElementById('email').value = email;
    document.getElementById('aniversario').value = aniv;
    document.getElementById('formContainer').style.display = 'block';
};

async function carregarTabela(termoBusca = "") {
    const tbody = document.getElementById('corpoTabela');
    tbody.innerHTML = "";
    
    let q = collection(db, "contatos");
    if (termoBusca) {
        q = query(collection(db, "contatos"), where("nome", "==", termoBusca));
    }

    const snap = await getDocs(q);
    
    snap.forEach((doc) => {
        const d = doc.data();
        tbody.innerHTML += `<tr>
            <td>${doc.id.substring(0, 5)}</td>
            <td>${d.nome}</td>
            <td>${d.telefone}</td>
            <td>${d.email}</td>
            <td>${d.aniversario || ''}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editarContato('${doc.id}','${d.nome}','${d.telefone}','${d.email}','${d.aniversario}')">
                    <i class="bi bi-pencil-fill"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="excluirContato('${doc.id}')">
                    <i class="bi bi-trash-fill"></i>
                </button>
            </td>
        </tr>`;
    });
}

document.getElementById('btnBuscar').addEventListener('click', () => {
    const busca = document.getElementById('buscaNome').value.trim();
    carregarTabela(busca);
});

carregarTabela();