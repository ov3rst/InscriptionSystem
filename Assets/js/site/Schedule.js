import { careers } from "../../../Data/Subjects.js";
import { GenerateConfirmForm } from "./Confirmation.js";
import { personalData } from "./PersonalData.js";

const d = document;
let subjects = [];
let scheduleValueSelected = [];
let data = {};

export function ConfirmationForm(container) {
  scheduleValueSelected = [];
  subjects = [];
  data = {};
  const scheduleSubjects = d.querySelectorAll(".accordion-header");
  const scheduleValue = d.querySelectorAll("input[type='radio']:checked");

  for (let i = 0; i < scheduleSubjects.length; i++) {
    subjects.push(scheduleSubjects[i].textContent);
  }

  for (let i = 0; i < scheduleValue.length; i++) {
    scheduleValueSelected.push(scheduleValue[i].value);
  }

  let filterSubjects = subjects.map((item, index) => ({
    subject: item,
    schedule: scheduleValueSelected[index],
  }));

  data = {
    ...personalData,
    subjects: filterSubjects,
  };
  GenerateConfirmForm(data, container);
}

export function GenerateScheduleForm(container) {
  let accordionItems = "";
  const selectedCareer = careers.find((c) => c.name === personalData.career);

  for (let i = 0; i < selectedCareer.subjects.length; i++) {
    accordionItems += `
              <div class="accordion-item">
                <h2 class="accordion-header">
                  <button
                    class="accordion-button"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse-${i + 1}"
                    aria-expanded="true"
                    aria-controls="collapse-${i + 1}"
                  >
                    ${selectedCareer.subjects[i].subject}
                  </button>
                </h2>
                <div
                  id="collapse-${i + 1}"
                  class="accordion-collapse collapse ${i === 0 ? "show" : ""}"
                  data-bs-parent="#scheduleAccordion"
                >
                  <div class="accordion-body d-flex gap-5 check-group">
                    <div>
                      <input
                        id="${selectedCareer.subjects[i].subject}-1"
                        type="radio"
                        name="schedule-${i + 1}"
                        value="${selectedCareer.subjects[i].schedule[0]}"
                        class="form-check-input form-check-inline me-1"
                        required
                        ${
                          scheduleValueSelected.includes(
                            selectedCareer.subjects[i].schedule[0]
                          )
                            ? "checked"
                            : ""
                        }
                      />
                      <label for="${selectedCareer.subjects[i].subject}-1">${
      selectedCareer.subjects[i].schedule[0]
    }</label>
                    </div>
                    <div>
                      <input
                        id="${selectedCareer.subjects[i].subject}-2"
                        type="radio"
                        name="schedule-${i + 1}"
                        value="${selectedCareer.subjects[i].schedule[1]}"
                        class="form-check-input form-check-inline me-1"
                        required
                        ${
                          scheduleValueSelected.includes(
                            selectedCareer.subjects[i].schedule[1]
                          )
                            ? "checked"
                            : ""
                        }
                      />
                      <label for="${selectedCareer.subjects[i].subject}-2">${
      selectedCareer.subjects[i].schedule[1]
    }</label>
                    </div>
                    <div>
                      <input
                        id="${selectedCareer.subjects[i].subject}-3"
                        type="radio"
                        name="schedule-${i + 1}"
                        value="${selectedCareer.subjects[i].schedule[2]}"
                        class="form-check-input form-check-inline"
                        required
                        ${
                          scheduleValueSelected.includes(
                            selectedCareer.subjects[i].schedule[2]
                          )
                            ? "checked"
                            : ""
                        }
                      />
                      <label for="${selectedCareer.subjects[i].subject}-3">${
      selectedCareer.subjects[i].schedule[2]
    }</label>
                    </div>
                  </div>
                </div>
              </div>
    `;
  }

  container.innerHTML = `
        <nav style="--bs-breadcrumb-divider: '>'" aria-label="breadcrumb" class="p-0 fw-semibold">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <a href="#" class="link-primary" id="personal-data">Datos personales</a>
            </li>
            <li class="breadcrumb-item active" aria-current="page">
              Selección de materia
            </li>
          </ol>
        </nav>
        <div class="card p-0">
          <h2 class="card-header h3 text-bg-primary">Selección de materia</h2>
          <div class="card-body">
            <div class="accordion" id="scheduleAccordion">
              ${accordionItems}
            </div>
            <div class="mt-3 float-end">
              <input
                id="btn-schedule"
                class="btn btn-primary fw-semibold"
                type="button"
                value="Siguiente"
              />
            </div>
          </div>
        </div>`;
}

export function ValidateSchedule() {
  const checksGroups = d.querySelectorAll(".check-group");
  let isValid = true;
  checksGroups.forEach((group) => {
    const checks = group.querySelectorAll("input[type='radio']");
    const isChecked = Array.from(checks).some((chk) => chk.checked);
    if (!isChecked) {
      group.classList.add("invalid");
      isValid = false;
    } else {
      group.classList.remove("invalid");
    }
  });
  return isValid;
}

export function ClearSchedule() {
  const radios = d.querySelectorAll("input[type='radio']");

  radios.forEach((item) => (item.checked = false));
  subjects = [];
  scheduleValueSelected = [];
}
