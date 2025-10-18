// Dummy Data
let patients = [
    { id: 'P001', name: 'Alice Smith', age: 30, gender: 'Female', contact: 'alice@example.com' },
    { id: 'P002', name: 'Bob Johnson', age: 45, gender: 'Male', contact: 'bob@example.com' },
    { id: 'P003', name: 'Charlie Brown', age: 25, gender: 'Male', contact: 'charlie@example.com' }
];

let doctors = [
    { id: 'D001', name: 'Dr. Emily White', specialty: 'Cardiologist' },
    { id: 'D002', name: 'Dr. John Davis', specialty: 'Pediatrician' }
];

let appointments = [
    { id: 'A001', patientId: 'P001', doctorId: 'D001', date: '2023-11-15', time: '10:00 AM' }
];

// --- DOM Elements ---
const navLinks = document.querySelectorAll('nav ul li a');
const sections = document.querySelectorAll('main .card');
const patientListBody = document.getElementById('patient-list');
const totalPatientsEl = document.getElementById('total-patients');
const activeDoctorsEl = document.getElementById('active-doctors');
const upcomingAppointmentsEl = document.getElementById('upcoming-appointments');
const monthlyRevenueEl = document.getElementById('monthly-revenue');

// --- Functions ---

// Function to show a specific section and hide others
function showSection(id) {
    sections.forEach(section => {
        if (section.id === id) {
            section.classList.remove('hidden');
        } else {
            section.classList.add('hidden');
        }
    });

    navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Function to update Dashboard Metrics
function updateDashboardMetrics() {
    totalPatientsEl.textContent = patients.length;
    activeDoctorsEl.textContent = doctors.length; // Assuming all listed doctors are active
    upcomingAppointmentsEl.textContent = appointments.length;
    monthlyRevenueEl.textContent = '$' + (Math.random() * 100000).toFixed(2); // Random dummy revenue
}

// Function to render Patient List
function renderPatientList() {
    patientListBody.innerHTML = ''; // Clear existing list
    patients.forEach(patient => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${patient.id}</td>
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.gender}</td>
            <td>${patient.contact}</td>
            <td>
                <button class="btn-edit" data-id="${patient.id}">Edit</button>
                <button class="btn-delete" data-id="${patient.id}">Delete</button>
            </td>
        `;
        patientListBody.appendChild(row);
    });
}

// --- Event Listeners ---

// Navigation clicks
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        showSection(targetId);
    });
});

// --- Initial Load ---
document.addEventListener('DOMContentLoaded', () => {
    showSection('dashboard'); // Show dashboard by default
    updateDashboardMetrics();
    renderPatientList();
});
