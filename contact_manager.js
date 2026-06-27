const readline = require('readline');
const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, 'contacts.json');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contacts = [];

// Load contacts from file
function loadContacts() {
    if (fs.existsSync(dataFile)) {
        try {
            const data = fs.readFileSync(dataFile, 'utf8');
            contacts = JSON.parse(data);
        } catch (err) {
            console.error("Error loading contacts from file.");
            contacts = [];
        }
    }
}

// Save contacts to file
function saveContacts() {
    try {
        fs.writeFileSync(dataFile, JSON.stringify(contacts, null, 2));
    } catch (err) {
        console.error("Error saving contacts to file.");
    }
}

function showMenu() {
    console.log("\n--- Contact Management System ---");
    console.log("1. Add a new contact");
    console.log("2. View contact list");
    console.log("3. Edit an existing contact");
    console.log("4. Delete a contact");
    console.log("5. Exit");
    
    rl.question("Select an option (1-5): ", (option) => {
        switch (option.trim()) {
            case '1':
                addContact();
                break;
            case '2':
                viewContacts();
                showMenu();
                break;
            case '3':
                editContact();
                break;
            case '4':
                deleteContact();
                break;
            case '5':
                console.log("Goodbye!");
                rl.close();
                break;
            default:
                console.log("Invalid option. Please try again.");
                showMenu();
                break;
        }
    });
}

function addContact() {
    rl.question("Enter Name: ", (name) => {
        rl.question("Enter Phone Number: ", (phone) => {
            rl.question("Enter Email Address: ", (email) => {
                contacts.push({ name: name.trim(), phone: phone.trim(), email: email.trim() });
                saveContacts();
                console.log("Contact added successfully!");
                showMenu();
            });
        });
    });
}

function viewContacts() {
    console.log("\n--- Contact List ---");
    if (contacts.length === 0) {
        console.log("No contacts found.");
    } else {
        contacts.forEach((c, index) => {
            console.log(`${index + 1}. Name: ${c.name}, Phone: ${c.phone}, Email: ${c.email}`);
        });
    }
}

function editContact() {
    viewContacts();
    if (contacts.length === 0) {
        showMenu();
        return;
    }

    rl.question("Enter the number of the contact to edit: ", (numStr) => {
        const index = parseInt(numStr, 10) - 1;
        if (isNaN(index) || index < 0 || index >= contacts.length) {
            console.log("Invalid contact number.");
            showMenu();
            return;
        }

        const contact = contacts[index];
        console.log(`Editing contact: ${contact.name}`);
        
        rl.question(`Enter new Name (leave blank to keep '${contact.name}'): `, (name) => {
            rl.question(`Enter new Phone (leave blank to keep '${contact.phone}'): `, (phone) => {
                rl.question(`Enter new Email (leave blank to keep '${contact.email}'): `, (email) => {
                    if (name.trim()) contact.name = name.trim();
                    if (phone.trim()) contact.phone = phone.trim();
                    if (email.trim()) contact.email = email.trim();
                    
                    saveContacts();
                    console.log("Contact updated successfully!");
                    showMenu();
                });
            });
        });
    });
}

function deleteContact() {
    viewContacts();
    if (contacts.length === 0) {
        showMenu();
        return;
    }

    rl.question("Enter the number of the contact to delete: ", (numStr) => {
        const index = parseInt(numStr, 10) - 1;
        if (isNaN(index) || index < 0 || index >= contacts.length) {
            console.log("Invalid contact number.");
            showMenu();
            return;
        }

        const deleted = contacts.splice(index, 1);
        saveContacts();
        console.log(`Contact '${deleted[0].name}' deleted successfully!`);
        showMenu();
    });
}

// Initialize
loadContacts();
showMenu();
