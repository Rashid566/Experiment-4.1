const readline = require('readline');

let employees = [
    { name: 'Alice', id: 'E101' },
    { name: 'Bob', id: 'E102' },
    { name: 'Charlie', id: 'E103' }
];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log('\nEmployee Management System');
    console.log('1. Add Employee');
    console.log('2. List Employees');
    console.log('3. Remove Employee');
    console.log('4. Exit');
}

function handleChoice(choice) {
    switch (choice.trim()) {
        case '1':
            addEmployee();
            break;
        case '2':
            listEmployees();
            showMenuAndPrompt();
            break;
        case '3':
            removeEmployee();
            break;
        case '4':
            console.log('Exiting Employee Management System. Goodbye! 👋');
            rl.close();
            break;
        default:
            console.log('Invalid choice. Please enter a number between 1 and 4.');
            showMenuAndPrompt();
            break;
    }
}

function showMenuAndPrompt() {
    rl.question('Enter your choice: ', handleChoice);
}

function addEmployee() {
    rl.question('Enter employee name: ', (name) => {
        if (!name.trim()) {
            console.log('Employee name cannot be empty.');
            addEmployee();
            return;
        }

        rl.question('Enter employee ID: ', (id) => {
            if (!id.trim()) {
                console.log('Employee ID cannot be empty.');
                addEmployee();
                return;
            }

            if (employees.some(emp => emp.id === id.toUpperCase())) {
                console.log(`Error: Employee ID ${id.toUpperCase()} already exists.`);
                showMenuAndPrompt();
                return;
            }

            const newEmployee = { name: name, id: id.toUpperCase() };
            employees.push(newEmployee);
            console.log(`Employee ${name} (ID: ${id.toUpperCase()}) added successfully. ✅`);
            showMenuAndPrompt();
        });
    });
}

function listEmployees() {
    console.log('\nEmployee List:');
    if (employees.length === 0) {
        console.log('No employees in the system.');
        return;
    }

    employees.forEach((employee, index) => {
        console.log(`${index + 1}. Name: ${employee.name}, ID: ${employee.id}`);
    });
}

function removeEmployee() {
    rl.question('Enter employee ID to remove: ', (idToRemove) => {
        const targetId = idToRemove.toUpperCase();
        
        const indexToRemove = employees.findIndex(emp => emp.id === targetId);
        
        if (indexToRemove === -1) {
            console.log(`Error: Employee with ID ${idToRemove} not found.`);
        } else {
            const removedEmployee = employees[indexToRemove];
            
            employees.splice(indexToRemove, 1);
            
            console.log(`Employee ${removedEmployee.name} (ID: ${targetId}) removed successfully. 🗑️`);
        }
        
        showMenuAndPrompt();
    });
}

showMenu();
showMenuAndPrompt();

rl.on('close', () => {
    process.exit(0);
});
