
// ==========================================
// 4PSTRACK - MAIN JAVASCRIPT
// ==========================================

// DEMO LOGIN CREDENTIALS
const DEMO_EMAIL = "amie.s@dswd.gov.ph";
const DEMO_PASSWORD = "demo1234";

// SAMPLE BENEFICIARY DATA
let beneficiaries = [
    {
        id: "4Ps-001234",
        name: "Elena Kressley Reyes",
        family: "Reyes Family",
        barangay: "Tankulan",
        purok: "Purok 1",
        children: 3,
        rhu: "Manolo Fortich RHU",
        status: "Compliant",
        date: "Nov 28, 2026"
    },
    {
        id: "4Ps-001235",
        name: "Jacko Luisa Santos",
        family: "Santos Family",
        barangay: "Tankulan",
        purok: "Purok 2",
        children: 2,
        rhu: "Tankulan Barangay Health Station",
        status: "For Monitoring",
        date: "Nov 28, 2026"
    },
    {
        id: "4Ps-001236",
        name: "Lola Remedios Cruz",
        family: "Dela Cruz Family",
        barangay: "Tankulan",
        purok: "Purok 3",
        children: 4,
        rhu: "Manolo Fortich RHU",
        status: "Suspended",
        date: "Nov 27, 2026"
    },
    {
        id: "4Ps-001237",
        name: "Corazon Garcia",
        family: "Garcia Family",
        barangay: "Tankulan",
        purok: "Purok 1",
        children: 2,
        rhu: "Tankulan Barangay Health Station",
        status: "Compliant",
        date: "Nov 27, 2026"
    },
    {
        id: "4Ps-001238",
        name: "Akoto C. Natoy",
        family: "Natoy Family",
        barangay: "Alae",
        purok: "Alae Proper",
        children: 1,
        rhu: "Alae Health Station",
        status: "Compliant",
        date: "Nov 26, 2026"
    },
    {
        id: "4Ps-001239",
        name: "Maritess Dizon",
        family: "Dizon Family",
        barangay: "Agusan Canyon",
        purok: "Agusan Canyon",
        children: 3,
        rhu: "Agusan Canyon BHS",
        status: "For Monitoring",
        date: "Nov 25, 2026"
    },
    {
        id: "4Ps-001240",
        name: "Shiela Ocampo",
        family: "Ocampo Family",
        barangay: "Damilag",
        purok: "Damilag",
        children: 2,
        rhu: "Damilag Health Station",
        status: "Compliant",
        date: "Nov 24, 2026"
    }
];

let currentFilter = "All";
let householdCounter = 1253;

// ==========================================
// LOGIN FUNCTION
// ==========================================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {

        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");

        renderAll();

        showToast("Welcome to 4PsTrack, Amie!");

    } else {
        alert("Invalid email or password. Please try again.");
    }
});

// FORGOT PASSWORD DEMO
document.getElementById("forgotPassword").addEventListener("click", function(event) {
    event.preventDefault();
    alert("Please contact your system administrator for password assistance.");
});

// ==========================================
// LOGOUT FUNCTION
// ==========================================

document.getElementById("logoutButton").addEventListener("click", function() {

    const confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        document.getElementById("app").classList.add("hidden");
        document.getElementById("loginPage").classList.remove("hidden");

        document.getElementById("loginForm").reset();

        showPage("dashboard");

    }
});

// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    const selectedButton = document.querySelector(
        `.nav-btn[data-page="${pageId}"]`
    );

    if (selectedButton) {
        selectedButton.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", function() {
        showPage(this.dataset.page);
    });

});

// ==========================================
// STATUS BADGE
// ==========================================

function statusBadge(status) {

    let className = "monitoring";

    if (status === "Compliant") {
        className = "compliant";
    }

    if (status === "Suspended") {
        className = "suspended";
    }

    return `<span class="status ${className}">${status}</span>`;
}

// ==========================================
// TABLE ROW GENERATOR
// ==========================================

function createDashboardRows(rows) {

    return rows.map(person => `
        <tr>
            <td><b>${person.id}</b></td>
            <td><b>${person.family}</b></td>
            <td>${person.purok}, ${person.barangay}, Manolo Fortich</td>
            <td>${statusBadge(person.status)}</td>
            <td>${person.date}</td>
            <td>
                <button class="table-action" onclick="viewBeneficiary('${person.id}')">◉</button>
                <button class="table-action" onclick="editBeneficiary('${person.id}')">✎</button>
            </td>
        </tr>
    `).join("");

}

function createBeneficiaryRows(rows) {

    return rows.map(person => `
        <tr>
            <td><b>${person.id}</b></td>
            <td>
                <b>${person.name}</b><br>
                <small>${person.family}</small>
            </td>
            <td>${person.purok}, ${person.barangay}, Bukidnon</td>
            <td>${person.children}</td>
            <td>${person.rhu}</td>
            <td>${statusBadge(person.status)}</td>
            <td>${person.date}</td>
            <td>
                <button class="table-action" onclick="viewBeneficiary('${person.id}')">◉</button>
                <button class="table-action" onclick="editBeneficiary('${person.id}')">✎</button>
            </td>
        </tr>
    `).join("");

}

// ==========================================
// RENDER DASHBOARD
// ==========================================

function renderDashboard() {

    document.getElementById("dashboardRows").innerHTML =
        createDashboardRows(beneficiaries.slice(0, 4));

}

// ==========================================
// RENDER BENEFICIARIES
// ==========================================

function renderBeneficiaries() {

    const search = document.getElementById("beneficiarySearch")
        .value.toLowerCase();

    const barangay = document.getElementById("barangayFilter").value;

    const filtered = beneficiaries.filter(person => {

        const matchesSearch =
            person.name.toLowerCase().includes(search) ||
            person.family.toLowerCase().includes(search) ||
            person.id.toLowerCase().includes(search);

        const matchesBarangay =
            barangay === "" || person.barangay === barangay;

        const matchesStatus =
            currentFilter === "All" ||
            person.status === currentFilter;

        return matchesSearch && matchesBarangay && matchesStatus;

    });

    document.getElementById("beneficiaryRows").innerHTML =
        createBeneficiaryRows(filtered);

}

// ==========================================
// RENDER MONITORING
// ==========================================

function renderMonitoring() {

    const monitoringData = beneficiaries.filter(person =>
        person.status !== "Compliant"
    );

    document.getElementById("monitorRows").innerHTML =
        monitoringData.map(person => `
            <tr>
                <td><b>${person.id}</b></td>
                <td>${person.name}</td>
                <td>${person.barangay}</td>
                <td>Education / Health / FDS</td>
                <td>${statusBadge(person.status)}</td>
                <td>${person.date}</td>
            </tr>
        `).join("");

}

// ==========================================
// RENDER HOUSEHOLDS
// ==========================================

function renderHouseholds() {

    document.getElementById("householdCards").innerHTML =
        beneficiaries.map(person => `
            <article class="panel household-card">

                <h3>${person.family}</h3>

                <p>
                    ${person.id} • ${person.name}
                </p>

                <p>
                    ${person.purok}, ${person.barangay},
                    Manolo Fortich, Bukidnon
                </p>

                <div class="facts">

                    <div>
                        <b>${person.children}</b>
                        <small>Children in School</small>
                    </div>

                    <div>
                        <b>${person.children + 2}</b>
                        <small>Household Members</small>
                    </div>

                    <div>
                        <b>2</b>
                        <small>Adults</small>
                    </div>

                    <div>
                        <b>${person.status === "Compliant" ? "98%" : "82%"}</b>
                        <small>Compliance</small>
                    </div>

                </div>

                <p>
                    ${statusBadge(person.status)}
                </p>

                <button class="outline"
                    onclick="viewBeneficiary('${person.id}')">
                    View Family Record
                </button>

            </article>
        `).join("");

}

// ==========================================
// RENDER ALL MODULES
// ==========================================

function renderAll() {

    renderDashboard();
    renderBeneficiaries();
    renderMonitoring();
    renderHouseholds();

}

// ==========================================
// BENEFICIARY FILTERS
// ==========================================

document.querySelectorAll("[data-filter]").forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;

        document.querySelectorAll("[data-filter]").forEach(item => {
            item.classList.remove("selected");
        });

        this.classList.add("selected");

        renderBeneficiaries();

    });

});

document.getElementById("beneficiarySearch")
    .addEventListener("input", renderBeneficiaries);

document.getElementById("barangayFilter")
    .addEventListener("change", renderBeneficiaries);

document.getElementById("resetFilters")
    .addEventListener("click", function() {

        document.getElementById("beneficiarySearch").value = "";
        document.getElementById("barangayFilter").value = "";

        currentFilter = "All";

        document.querySelectorAll("[data-filter]").forEach(button => {
            button.classList.toggle(
                "selected",
                button.dataset.filter === "All"
            );
        });

        renderBeneficiaries();

    });

// ==========================================
// DASHBOARD SEARCH
// ==========================================

document.getElementById("dashboardSearchButton")
    .addEventListener("click", function() {

        document.getElementById("beneficiarySearch").value =
            document.getElementById("dashboardSearch").value;

        currentFilter = "All";

        document.querySelectorAll("[data-filter]").forEach(button => {
            button.classList.toggle(
                "selected",
                button.dataset.filter === "All"
            );
        });

        showPage("beneficiaries");

        renderBeneficiaries();

    });

// ==========================================
// OPEN REGISTRATION MODAL
// ==========================================

function openModal() {

    householdCounter++;

    document.getElementById("newId").value =
        "4Ps-" + String(householdCounter).padStart(6, "0");

    document.getElementById("modal").classList.add("show");

}

function closeModal() {

    document.getElementById("modal").classList.remove("show");

}

// ==========================================
// ADD DEPENDENT
// ==========================================

function addDependent() {

    const container = document.getElementById("dependents");

    const dependent = document.createElement("div");

    dependent.className = "dependent";

    dependent.innerHTML = `
        <input type="text" placeholder="Dependent full name" required>

        <select>
            <option>Elementary</option>
            <option>Junior High School</option>
            <option>Senior High School</option>
            <option>Daycare</option>
        </select>

        <button type="button" class="outline"
            onclick="this.parentElement.remove()">
            ×
        </button>
    `;

    container.appendChild(dependent);

}

// ==========================================
// REGISTER BENEFICIARY
// ==========================================

document.getElementById("registerForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("newName")
            .value.trim();

        const id = document.getElementById("newId").value;

        const purok = document.getElementById("newPurok")
            .value.trim();

        const barangay = document.getElementById("newBarangay").value;

        const status = document.getElementById("newStatus").value;

        const dependents = document.querySelectorAll(
            "#dependents .dependent"
        );

        if (!name || !purok) {
            alert("Please complete the required information.");
            return;
        }

        const newPerson = {

            id: id,

            name: name,

            family: name.split(" ").slice(-1)[0] + " Family",

            barangay: barangay,

            purok: purok,

            children: dependents.length,

            rhu: barangay === "Tankulan"
                ? "Manolo Fortich RHU"
                : barangay + " Health Station",

            status: status,

            date: "Nov 29, 2026"

        };

        beneficiaries.unshift(newPerson);

        renderAll();

        closeModal();

        this.reset();

        document.getElementById("dependents").innerHTML = `
            <div class="dependent">
                <input type="text" placeholder="Dependent full name" required>
                <select>
                    <option>Elementary</option>
                    <option>Junior High School</option>
                    <option>Senior High School</option>
                    <option>Daycare</option>
                </select>
            </div>
        `;

        showToast("Beneficiary successfully registered!");

    });

// ==========================================
// VIEW BENEFICIARY
// ==========================================

function viewBeneficiary(id) {

    const person = beneficiaries.find(item => item.id === id);

    if (!person) return;

    alert(
        "BENEFICIARY DETAILS\n\n" +
        "Household ID: " + person.id + "\n" +
        "Name: " + person.name + "\n" +
        "Family: " + person.family + "\n" +
        "Barangay: " + person.barangay + "\n" +
        "Address: " + person.purok + "\n" +
        "Children: " + person.children + "\n" +
        "RHU/BHS: " + person.rhu + "\n" +
        "Status: " + person.status
    );

}

// ==========================================
// EDIT BENEFICIARY
// ==========================================

function editBeneficiary(id) {

    const person = beneficiaries.find(item => item.id === id);

    if (!person) return;

    const updatedName = prompt(
        "Edit beneficiary name:",
        person.name
    );

    if (updatedName && updatedName.trim()) {

        person.name = updatedName.trim();

        renderAll();

        showToast("Beneficiary record updated!");

    }

}

// ==========================================
// EXPORT CSV
// ==========================================

function exportCSV() {

    const headers = [
        "Household ID",
        "Beneficiary Name",
        "Family",
        "Barangay",
        "Purok",
        "Children",
        "Assigned RHU/BHS",
        "Compliance Status",
        "Last Updated"
    ];

    const rows = beneficiaries.map(person => [

        person.id,
        person.name,
        person.family,
        person.barangay,
        person.purok,
        person.children,
        person.rhu,
        person.status,
        person.date

    ]);

    const csvContent = [headers, ...rows]
        .map(row =>
            row.map(value =>
                '"' + String(value).replaceAll('"', '""') + '"'
            ).join(",")
        )
        .join("\n");

    const blob = new Blob(
        [csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "4PsTrack_Beneficiary_Report.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    showToast("CSV report exported successfully!");

}

// ==========================================
// TOAST NOTIFICATION
// ==========================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    }, 3000);

}

// ==========================================
// INITIALIZATION
// ==========================================

renderAll();
