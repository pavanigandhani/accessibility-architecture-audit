const STORAGE_KEY = "customers";

function getCustomers() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCustomers(customers) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
}

// Dashboard customer management
const customerForm = document.getElementById("customerForm");

if (customerForm) {
    const nameInput = document.getElementById("customerName");
    const emailInput = document.getElementById("customerEmail");
    const phoneInput = document.getElementById("customerPhone");
    const customerList = document.getElementById("customerList");
    const customerCount = document.getElementById("customerCount");
    const searchInput = document.getElementById("searchCustomer");
    const message = document.getElementById("message");

    let customers = getCustomers();

    function renderCustomers() {
        customerList.innerHTML = "";

        const search = searchInput.value.toLowerCase();

        const filtered = customers.filter(customer =>
            customer.name.toLowerCase().includes(search) ||
            customer.email.toLowerCase().includes(search)
        );

        filtered.forEach(customer => {
            const row = document.createElement("tr");

            [customer.name, customer.email, customer.phone].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";

            editButton.addEventListener("click", () => {
                const newName = prompt("Customer name:", customer.name);
                if (newName === null || !newName.trim()) return;

                const newEmail = prompt("Customer email:", customer.email);
                if (newEmail === null || !newEmail.trim()) return;

                const newPhone = prompt("Customer phone:", customer.phone);
                if (newPhone === null || !newPhone.trim()) return;

                customer.name = newName.trim();
                customer.email = newEmail.trim();
                customer.phone = newPhone.trim();

                saveCustomers(customers);
                renderCustomers();
                message.textContent = "Customer updated successfully!";
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                if (!confirm("Delete this customer?")) return;

                customers = customers.filter(item => item.id !== customer.id);
                saveCustomers(customers);
                renderCustomers();
                message.textContent = "Customer deleted successfully!";
            });

            actions.append(editButton, deleteButton);
            row.appendChild(actions);
            customerList.appendChild(row);
        });

        customerCount.textContent = customers.length;
    }

    customerForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();

        if (!name || !email || !phone) {
            message.textContent = "Please fill in all fields.";
            return;
        }

        customers.push({
            id: Date.now(),
            name,
            email,
            phone
        });

        saveCustomers(customers);
        customerForm.reset();
        renderCustomers();

        message.textContent = "Customer added successfully!";
    });

    searchInput.addEventListener("input", renderCustomers);

    renderCustomers();

    const dialog = document.getElementById("detailsDialog");
    const openButton = document.getElementById("openDialog");
    const closeButton = document.getElementById("closeDialog");

    if (dialog && openButton && closeButton) {
        openButton.addEventListener("click", () => dialog.showModal());
        closeButton.addEventListener("click", () => dialog.close());
    }
}

// Reports page
const reportCustomerList = document.getElementById("reportCustomerList");

if (reportCustomerList) {
    const customers = getCustomers();
    const reportCount = document.getElementById("reportCustomerCount");

    reportCount.textContent = customers.length;

    customers.forEach(customer => {
        const row = document.createElement("tr");

        [customer.name, customer.email, customer.phone].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        reportCustomerList.appendChild(row);
    });
}