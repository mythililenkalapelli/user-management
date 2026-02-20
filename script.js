
let users = JSON.parse(localStorage.getItem("users")) || [];

let editIndex = -1;


document.getElementById("userForm").addEventListener("submit", function(e) {

    e.preventDefault();   

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("roleError").innerText = "";

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let role = document.getElementById("role").value;
    let statusElement = document.querySelector('input[name="status"]:checked');

    let valid = true;

   
    if (name.length < 3) {
        document.getElementById("nameError").innerText = "Name must be at least 3 characters";
        valid = false;
    }

 
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Enter valid email";
        valid = false;
    }


    let phonePattern = /^\d{10}$/;
    if (!phonePattern.test(phone)) {
        document.getElementById("phoneError").innerText = "Phone must be 10 digits";
        valid = false;
    }

    if (role === "") {
        document.getElementById("roleError").innerText = "Please select role";
        valid = false;
    }


    if (!statusElement) {
        alert("Please select status");
        valid = false;
    }


    if (!valid) {
        return;
    }

    let user = {
        id: editIndex === -1 ? users.length + 1 : users[editIndex].id,
        name: name,
        email: email,
        phone: phone,
        role: role,
        status: statusElement.value
    };


    if (editIndex === -1) {
 
        users.push(user);
    } else {

        users[editIndex] = user;
        editIndex = -1;
        document.getElementById("submitBtn").innerText = "Add User";
    }


    localStorage.setItem("users", JSON.stringify(users));


    renderTable();

    document.getElementById("userForm").reset();

});



function renderTable() {

    let tbody = document.getElementById("userTableBody");
    tbody.innerHTML = "";

    for (let i = 0; i < users.length; i++) {

        let user = users[i];

        let row = `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td>${user.role}</td>
                <td>${user.status}</td>
                <td>
                    <button onclick="editUser(${i})">Edit</button>
                    <button onclick="deleteUser(${i})">Delete</button>
                </td>
            </tr>
        `;

        tbody.innerHTML += row;
    }
}



function editUser(index) {

    let user = users[index];

    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("phone").value = user.phone;
    document.getElementById("role").value = user.role;


    document.querySelector(`input[value="${user.status}"]`).checked = true;

    editIndex = index;

    document.getElementById("submitBtn").innerText = "Update User";
}



function deleteUser(index) {

    let confirmation = confirm("Are you sure you want to delete this user?");

    if (confirmation) {
        users.splice(index, 1);
        localStorage.setItem("users", JSON.stringify(users));
        renderTable();
    }
}


renderTable();
``