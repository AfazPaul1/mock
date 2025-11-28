// Mock data
let users = [
    { id: 1, name: "Alice", email: "alice@mail.com", role: "Admin" },
    { id: 2, name: "Bob", email: "bob@mail.com", role: "Member" },
    { id: 3, name: "Carol", email: "carol@mail.com", role: "Viewer" }
];

// DOM references
const usersTable = document.getElementById("usersTable");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");

const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const roleInput = document.getElementById("roleInput");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

let editingId = null;
function renderUsers() {
    usersTable.innerHTML = ""; // clear

    const search = searchInput.value.toLowerCase();

    users
        .filter(u => 
            u.name.toLowerCase().includes(search) || 
            u.email.toLowerCase().includes(search)
        )
        .forEach(user => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>
                    <button class="editBtn" data-id="${user.id}">Edit</button>
                    <button class="delBtn" data-id="${user.id}">Delete</button>
                </td>
            `;

            usersTable.appendChild(tr);
        });
}
renderUsers();
searchInput.addEventListener("input", renderUsers);
addBtn.addEventListener("click", () => {
    editingId = null;
    modalTitle.textContent = "Add User";
    nameInput.value = "";
    emailInput.value = "";
    roleInput.value = "Member";
    modalBackdrop.style.display = "flex";
});
cancelBtn.addEventListener("click", () => {
    modalBackdrop.style.display = "none";
});
saveBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const role = roleInput.value;

    if (!name || !email) {
        alert("Both fields required");
        return;
    }

    if (editingId === null) {
        // ADD
        users.push({
            id: Date.now(),
            name,
            email,
            role
        });
    } else {
        // EDIT
        const u = users.find(u => u.id === editingId);
        u.name = name;
        u.email = email;
        u.role = role;
    }

    modalBackdrop.style.display = "none";
    renderUsers();
});
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("editBtn")) {
        const id = +e.target.dataset.id;
        const u = users.find(u => u.id === id);

        editingId = id;
        modalTitle.textContent = "Edit User";
        nameInput.value = u.name;
        emailInput.value = u.email;
        roleInput.value = u.role;
        modalBackdrop.style.display = "flex";
    }

    if (e.target.classList.contains("delBtn")) {
        const id = +e.target.dataset.id;
        users = users.filter(u => u.id !== id);
        renderUsers();
    }
});
const statsBox = document.getElementById("statsBox");

function renderStats() {
    statsBox.textContent = "Total Users: " + users.length;
}

function refreshAll() {
    renderUsers();
    renderStats();
}

refreshAll();

// modify all places where you did renderUsers() -> refreshAll()
