let allCourses = [];
let filteredCourses = [];
let currentPage = 1;
let perPage = 3;

// загрузка курсов
getData("/api/courses")
    .then(data => {
        allCourses = data;
        filteredCourses = data;
        renderCourses();
    })
    .catch(err => showError(err.message));

// отображение курсов
function renderCourses() {
    const list = document.getElementById("coursesList");
    list.innerHTML = "";

    const start = (currentPage - 1) * perPage;
    const pageItems = filteredCourses.slice(start, start + perPage);

    pageItems.forEach(course => {
        list.innerHTML += `
      <div class="col-md-4 mb-3">
        <div class="card h-100">
          <img src="../images/courses-default.jpg" class="card-img-top" alt="Курс">
          <div class="card-body">
            <h5>${course.name}</h5>
            <p title="${course.description}">
              ${course.description.slice(0, 80)}...
            </p>
            <p><strong>Уровень:</strong> ${course.level}</p>

            <button
              class="btn btn-primary mt-2"
              data-bs-toggle="modal"
              data-bs-target="#orderModal"
              onclick="openOrderModal('${course.name}')">
              Записаться
            </button>
          </div>
        </div>
      </div>
    `;
    });

    renderPagination();
}

// фильтр по поиску
document.getElementById("courseSearch").addEventListener("keydown", e => {
    const query = e.target.value.trim();

    filterCourses(query);
    filterTutors(query);
});

function filterCourses(query) {
    const q = query.toLowerCase();

    filteredCourses = allCourses.filter(course =>
        course.name.toLowerCase().includes(q) ||
        course.level.toLowerCase().includes(q)
    );

    currentPage = 1;
    renderCourses();
}


// пагинация
function renderPagination() {
    const pag = document.getElementById("coursesPagination");
    pag.innerHTML = "";

    const totalPages = Math.ceil(filteredCourses.length / perPage);

    for (let i = 1; i <= totalPages; i++) {
        pag.innerHTML += `
      <li class="page-item ${i === currentPage ? "active" : ""}">
        <button class="page-link" onclick="goToPage(${i})">${i}</button>
      </li>
    `;
    }
}

function goToPage(page) {
    currentPage = page;
    renderCourses();
}

// модальное окно
function openOrderModal(courseName) {
    document.getElementById("orderCourse").value = courseName;
}
