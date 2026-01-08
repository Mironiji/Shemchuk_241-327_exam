let allTutors = [];

// загрузка данных
getData("/api/tutors")
    .then(data => {
        allTutors = data;
        renderTutors(data);
    })
    .catch(err => showError(err.message));

// фильтры
document.getElementById("experienceFilter").addEventListener("input", applyFilters);
document.getElementById("levelFilter").addEventListener("change", applyFilters);

function applyFilters() {
    const minExp = Number(document.getElementById("experienceFilter").value) || 0;
    const level = document.getElementById("levelFilter").value;

    const filtered = allTutors.filter(tutor => {
        const expOk = tutor.work_experience >= minExp;
        const levelOk = level === "" || tutor.language_level === level;
        return expOk && levelOk;
    });

    renderTutors(filtered);
}

// отображение на страницу
function renderTutors(tutors) {
    const list = document.getElementById("tutorsList");
    list.innerHTML = "";

    tutors.forEach(tutor => {
        list.innerHTML += `
      <div class="col-md-4 mb-3">
        <div class="card h-100">
          <img 
            src="images/tutor-default.jpg"
            class="card-img-top"
            alt="Фото репетитора"
          >
          <div class="card-body">
            <h5 class="card-title">${tutor.name}</h5>
            <p>Опыт: ${tutor.work_experience} лет</p>
            <p>Языки: ${tutor.languages_offered.join(", ")}</p>
            <p>Уровень: ${tutor.language_level}</p>
            <p><strong>${tutor.price_per_hour} ₽ / час</strong></p>
          </div>
        </div>
      </div>
    `;
    });

    if (tutors.length === 0) {
        list.innerHTML = `
      <div class="alert alert-warning">
        Репетиторы по заданным фильтрам не найдены
      </div>
    `;
    }
}
