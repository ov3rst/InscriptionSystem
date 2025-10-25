import { careers } from "../../../Data/Subjects.js";
import { GenerateScheduleForm } from "./Schedule.js";

const d = document;

let fullName = "";
let province = "";
let city = "";
let sector = "";
let street = "";
let careerValue = "";
export let personalData = {};

export function NextForm(container) {
  const personalName = d.getElementById("name");
  const personalProvince = d.getElementById("province");
  const personalCity = d.getElementById("city");
  const personalSector = d.getElementById("sector");
  const personalStreet = d.getElementById("street");
  const personalCareer = d.getElementById("career");

  fullName = personalName.value;
  province = personalProvince.value;
  city = personalCity.value;
  sector = personalSector.value;
  street = personalStreet.value;
  careerValue = personalCareer.value;

  personalData = {
    fullName,
    province,
    city,
    sector,
    street,
    career: careerValue,
    careerSpanish: "",
  };

  GenerateScheduleForm(container);
}

export function GeneratePersonalForm(container) {
  let options = "";

  for (let i = 0; i < careers.length; i++) {
    options += `<option value="${careers[i].name}" ${
      careerValue === careers[i].name ? "selected" : ""
    }>${careers[i].spanishName}</option>${
      i === careers.length - 1 ? "" : "\n"
    }`;
  }

  container.innerHTML = `
  <span class="p-0 mb-3 fw-semibold text-white-50">Datos personales</span>
        <div class="card p-0">
          <h2 class="card-header h3 text-bg-primary">Datos personales</h2>
          <div class="card-body">
            <form class="initial-form">
              <div class="mb-3">
                <label for="name" class="form-label">Nombre</label>
                <input class="form-control" id="name" type="text" value="${fullName}" required />
              </div>
              <div class="mb-3">
                <label for="province" class="form-label">Provincia</label>
                <input
                  class="form-control"
                  id="province"
                  type="text"
                  value="${province}"
                  required
                />
              </div>
              <div class="mb-3">
                <label for="city" class="form-label">Ciudad</label>
                <input class="form-control" id="city" type="text" value="${city}" required />
              </div>
              <div class="mb-3">
                <label for="sector" class="form-label">Sector</label>
                <input class="form-control" id="sector" type="text" value="${sector}" required />
              </div>
              <div class="mb-3">
                <label for="street" class="form-label">Calle</label>
                <input class="form-control" id="street" type="text" value="${street}" required />
              </div>
              <div class="mb-3">
                <label for="career" class="form-label">Carrera</label>
                <select id="career" class="form-select">
                  <option value="">Seleccione una carrera</option>
                  ${options}
                </select>
              </div>
              <div class="d-flex float-end">
                <input
                  class="btn btn-warning fw-semibold me-2"
                  id="btn-clear"
                  type="button"
                  value="Limpiar"
                />
                <input
                  class="btn btn-primary fw-semibold"
                  id="btn-next"
                  type="button"
                  value="Siguiente"
                />
              </div>
            </form>
          </div>
        </div>`;
}

export function Clear() {
  fullName = "";
  province = "";
  city = "";
  sector = "";
  street = "";
  careerValue = "";

  const inputs = d.querySelectorAll("input[type='text']");

  inputs.forEach((item) => (item.value = ""));
  const select = d.getElementById("career");
  select.classList.remove("valid");
  select.value = "";
  d.getElementById("name").focus();
}

export function ValidatePersonalData() {
  const inputs = d.querySelectorAll("input[type='text'], select");
  let isValid = true;

  inputs.forEach((item) => {
    if (item.value === "" || item.value === null || item.value === undefined) {
      item.classList.add("invalid");
      isValid = false;
    } else {
      item.classList.remove("invalid");
    }
  });

  return isValid;
}
