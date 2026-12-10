const API_URL = "https://dummyjson.com/users";

const userContainer = document.getElementById("userContainer");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const noResults = document.getElementById("noResults");

const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortFilter = document.getElementById("sortFilter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

const refreshBtn = document.getElementById("refreshBtn");

const userModal = document.getElementById("userModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let allUsers = [];
let currentPage = 1;

const usersPerPage = 10;


// Fetch all users using API pagination
async function fetchUsers() {

    loading.hidden = false;
    errorMessage.textContent = "";
    userContainer.innerHTML = "";
    noResults.hidden = true;
    refreshBtn.disabled = true;

    try {

        allUsers = [];

        let skip = 0;
        let total = 0;

        do {

            const response = await fetch(
                `${API_URL}?limit=10&skip=${skip}`
            );

            if (!response.ok) {
                throw new Error("Unable to fetch user details.");
            }

            const data = await response.json();

            allUsers.push(...data.users);

            total = data.total;
            skip += data.users.length;

            if (data.users.length === 0) {
                break;
            }

        } while (skip < total);

        currentPage = 1;

        updateStatistics();
        loadDepartments();
        displayUsers();

    } catch (error) {

        errorMessage.textContent =
            "Something went wrong. Please check your internet connection and try again.";

        console.error(error);

    } finally {

        loading.hidden = true;
        refreshBtn.disabled = false;

    }
}


// Display dashboard statistics
function updateStatistics() {

    const maleCount = allUsers.filter(
        user => user.gender === "male"
    ).length;

    const femaleCount = allUsers.filter(
        user => user.gender === "female"
    ).length;

    const departments = [
        ...new Set(allUsers.map(user => user.company.department))
    ];

    document.getElementById("totalUsers").textContent =
        allUsers.length;

    document.getElementById("maleUsers").textContent =
        maleCount;

    document.getElementById("femaleUsers").textContent =
        femaleCount;

    document.getElementById("totalDepartments").textContent =
        departments.length;
}


// Load department options dynamically
function loadDepartments() {

    const departments = [
        ...new Set(allUsers.map(user => user.company.department))
    ];

    departmentFilter.innerHTML =
        '<option value="">All Departments</option>';

    departments.sort().forEach(department => {

        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);

    });
}


// Search, filter and sort users
function getFilteredUsers() {

    let filteredUsers = [...allUsers];

    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    const genderValue = genderFilter.value;
    const ageValue = ageFilter.value;
    const departmentValue = departmentFilter.value;
    const sortValue = sortFilter.value;


    // Search by first name or last name
    filteredUsers = filteredUsers.filter(user => {

        const firstName = user.firstName.toLowerCase();
        const lastName = user.lastName.toLowerCase();

        return firstName.includes(searchValue) ||
               lastName.includes(searchValue);

    });


    // Gender filter
    if (genderValue) {

        filteredUsers = filteredUsers.filter(
            user => user.gender === genderValue
        );

    }


    // Age filter
    if (ageValue === "above") {

        filteredUsers = filteredUsers.filter(
            user => user.age > 30
        );

    } else if (ageValue === "below") {

        filteredUsers = filteredUsers.filter(
            user => user.age < 30
        );

    }


    // Department filter
    if (departmentValue) {

        filteredUsers = filteredUsers.filter(
            user => user.company.department === departmentValue
        );

    }


    // Sorting
    if (sortValue === "first-asc") {

        filteredUsers.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );

    } else if (sortValue === "first-desc") {

        filteredUsers.sort((a, b) =>
            b.firstName.localeCompare(a.firstName)
        );

    } else if (sortValue === "age-asc") {

        filteredUsers.sort((a, b) => a.age - b.age);

    } else if (sortValue === "age-desc") {

        filteredUsers.sort((a, b) => b.age - a.age);

    }

    return filteredUsers;

}


// Create a paragraph element with safe text
function createInfo(label, value) {

    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = label + ": ";

    paragraph.appendChild(strong);
    paragraph.append(document.createTextNode(value ?? "N/A"));

    return paragraph;
}


// Display user cards
function displayUsers() {

    userContainer.innerHTML = "";

    const filteredUsers = getFilteredUsers();

    document.getElementById("resultCount").textContent =
        `Showing ${filteredUsers.length} users`;

    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (filteredUsers.length === 0) {

        noResults.hidden = false;
        pageInfo.textContent = "Page 0 of 0";

        prevBtn.disabled = true;
        nextBtn.disabled = true;

        return;

    }

    noResults.hidden = true;

    const startIndex = (currentPage - 1) * usersPerPage;

    const paginatedUsers = filteredUsers.slice(
        startIndex,
        startIndex + usersPerPage
    );


    paginatedUsers.forEach(user => {

        const card = document.createElement("div");
        card.className = "user-card";

        const top = document.createElement("div");
        top.className = "user-top";

        const image = document.createElement("img");
        image.src = user.image;
        image.alt = `${user.firstName} ${user.lastName}`;

        const nameSection = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = `${user.firstName} ${user.lastName}`;

        const userId = document.createElement("p");
        userId.textContent = `User ID: ${user.id}`;

        nameSection.append(name, userId);
        top.append(image, nameSection);

        const info = document.createElement("div");
        info.className = "user-info";

        info.append(
            createInfo("Age", user.age),
            createInfo("Gender", user.gender),
            createInfo("Email", user.email),
            createInfo("Phone", user.phone),
            createInfo(
                "Address",
                `${user.address.address}, ${user.address.city}`
            ),
            createInfo("Company", user.company.name)
        );

        const viewButton = document.createElement("button");
        viewButton.className = "view-btn";
        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", () => {
            showUserDetails(user);
        });

        card.append(top, info, viewButton);

        userContainer.appendChild(card);

    });


    pageInfo.textContent =
        `Page ${currentPage} of ${totalPages}`;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;

}


// Show complete user details in modal
function showUserDetails(user) {

    modalBody.innerHTML = "";

    const image = document.createElement("img");
    image.src = user.image;
    image.alt = `${user.firstName} ${user.lastName}`;
    image.className = "modal-user-image";

    const details = document.createElement("div");
    details.className = "modal-details";

    const userDetails = [
        ["User ID", user.id],
        ["First Name", user.firstName],
        ["Last Name", user.lastName],
        ["Age", user.age],
        ["Gender", user.gender],
        ["Email", user.email],
        ["Phone", user.phone],
        ["Address", `${user.address.address}, ${user.address.city}, ${user.address.state}`],
        ["Company", user.company.name],
        ["Department", user.company.department],
        ["Job Title", user.company.title]
    ];

    details.append(
        ...userDetails.map(([label, value]) =>
            createInfo(label, value)
        )
    );

    modalBody.append(image, details);

    userModal.style.display = "flex";

}


// Search event
searchInput.addEventListener("input", () => {

    currentPage = 1;
    displayUsers();

});


// Filter events
genderFilter.addEventListener("change", () => {

    currentPage = 1;
    displayUsers();

});

ageFilter.addEventListener("change", () => {

    currentPage = 1;
    displayUsers();

});

departmentFilter.addEventListener("change", () => {

    currentPage = 1;
    displayUsers();

});


// Sorting event
sortFilter.addEventListener("change", () => {

    currentPage = 1;
    displayUsers();

});


// Previous page
prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--;
        displayUsers();

    }

});


// Next page
nextBtn.addEventListener("click", () => {

    const totalPages = Math.ceil(
        getFilteredUsers().length / usersPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;
        displayUsers();

    }

});


// Refresh API data
refreshBtn.addEventListener("click", () => {

    searchInput.value = "";
    genderFilter.value = "";
    ageFilter.value = "";
    departmentFilter.value = "";
    sortFilter.value = "";

    fetchUsers();

});


// Close modal
closeModal.addEventListener("click", () => {

    userModal.style.display = "none";

});


// Close modal when clicking outside
userModal.addEventListener("click", event => {

    if (event.target === userModal) {

        userModal.style.display = "none";

    }

});


// Initial API call
fetchUsers();