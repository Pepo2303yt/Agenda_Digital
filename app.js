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
    document.getElementById('editId').value = "";
    document.getElementById('nome').value = "";
    document.getElementById('telefone').value = "";
    document.getElementById('email').value = "";
    document.getElementById('aniversario').value = "";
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

    if (!dados.nome) { alert("O campo Nome é obrigatório!"); return; }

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

window.editarContato = (id, nome, tel, email, aniv) => {
    document.getElementById('editId').value = id;
    document.getElementById('nome').value = nome;
    document.getElementById('telefone').value = tel;
    document.getElementById('email').value = email;
    document.getElementById('aniversario').value = aniv;
    document.getElementById('formContainer').style.display = 'block';
};

window.excluirContato = async (id) => {
    console.log("Tentando excluir o ID:", id);
    if (confirm("Deseja realmente excluir este contato?")) {
        try {
            await deleteDoc(doc(db, "contatos", id));
            console.log("Excluído com sucesso!");
            location.reload();
        } catch (error) {
            console.error("Erro ao excluir: ", error);
        }
    }
};

async function carregarTabela(termoBusca = "") {
    const tbody = document.getElementById('corpoTabela');
    tbody.innerHTML = "";
    
    let q = collection(db, "contatos");
    if (termoBusca) {
        q = query(collection(db, "contatos"), where("nome", "==", termoBusca));
    }

    const snap = await getDocs(q);
    
    snap.forEach((docSnap) => {
        const d = docSnap.data();
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>${docSnap.id.substring(0, 5)}</td>
            <td>${d.nome}</td>
            <td>${d.telefone}</td>
            <td>${d.email}</td>
            <td>${d.aniversario || ''}</td>
            <td id="td-${docSnap.id}"></td>
        `;
        
        const btnEdit = document.createElement('button');
        btnEdit.className = "btn btn-sm btn-outline-primary me-2";
        btnEdit.innerHTML = `<i class="bi bi-pencil-fill"></i>`;
        btnEdit.onclick = () => editarContato(docSnap.id, d.nome, d.telefone, d.email, d.aniversario);
        
        const btnDel = document.createElement('button');
        btnDel.className = "btn btn-sm btn-outline-danger";
        btnDel.innerHTML = `<i class="bi bi-trash-fill"></i>`;
        btnDel.onclick = () => excluirContato(docSnap.id);
        
        tr.querySelector(`#td-${docSnap.id}`).append(btnEdit, btnDel);
        tbody.appendChild(tr);
    });
}

document.getElementById('btnBuscar').addEventListener('click', () => {
    const busca = document.getElementById('buscaNome').value.trim();
    carregarTabela(busca);
});

carregarTabela();