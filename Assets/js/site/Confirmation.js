import { careers } from "../../../Data/Subjects.js";

const d = document;
const days = {
  Lu: 0,
  Ma: 1,
  Mi: 2,
  Ju: 3,
  Vi: 4,
  Sa: 5,
};

export function GenerateConfirmForm(data, container) {
  const spanishCareerName = careers.find(
    (c) => c.name === data.career
  ).spanishName;

  let tableData = "";

  console;
  for (let i = 0; i < data.subjects.length; i++) {
    tableData += "<tr>\n";
    for (let j = 0; j < 6; j++) {
      if (j === 0)
        tableData += `\t<th scope="row">${data.subjects[i].subject}</th>\n`;
      if (days[data.subjects[i].schedule.slice(0, 2)] === j)
        tableData += `\t<td>${data.subjects[i].schedule}</td>\n`;
      else tableData += "\t<td></td>\n";

      if (j === 5) tableData += "</tr>\n";
    }
  }

  container.innerHTML = `
        <nav style="--bs-breadcrumb-divider: '>'" aria-label="breadcrumb" class="p-0 fw-semibold">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <a href="#" class="link-primary" id="personal-data">Datos personales</a>
            </li>
            <li class="breadcrumb-item" aria-current="page">
              <a href="#" class="link-primary" id="schedule-data">Selección de materia</a>
            </li>
            <li class="breadcrumb-item active" aria-current="page">Confirmación</li>
          </ol>
        </nav>
        <div class="card p-0">
          <h2 class="card-header h3 text-bg-success">Confirmación</h2>
          <div class="card-body">
            <div class="card">
              <h3 class="card-header text-bg-primary h4">Datos basicos</h3>
              <ul class="list-group list-group-flush">
                <li class="list-group-item">
                  <strong class="fw-semibold">Nombre:</strong> ${data.fullName}
                </li>
                <li class="list-group-item">
                  <strong class="fw-semibold">Provincia:</strong> ${data.province}
                </li>
                <li class="list-group-item">
                  <strong class="fw-semibold">Ciudad:</strong> ${data.city}
                </li>
                <li class="list-group-item">
                  <strong class="fw-semibold">Sector:</strong> ${data.sector}
                </li>
                <li class="list-group-item">
                  <strong class="fw-semibold">Calle: </strong> ${data.street}
                </li>
                <li class="list-group-item">
                  <strong class="fw-semibold">Carrera:</strong> ${spanishCareerName}
                </li>
              </ul>
            </div>
            <table class="table table-striped table-success mt-3 mb-0">
              <thead>
                <tr>
                  <th scope="col">Asignatura</th>
                  <th scope="col">Lu</th>
                  <th scope="col">Ma</th>
                  <th scope="col">Mi</th>
                  <th scope="col">Ju</th>
                  <th scope="col">Vi</th>
                  <th scope="col">Sa</th>
                </tr>
              </thead>
              <tbody class="table-group-divider">
                ${tableData}
              </tbody>
            </table>
            <div class="mt-3 float-end">
              <input
                id="btn-finish"
                class="btn btn-success fw-semibold"
                type="button"
                value="Finalizar"
              />
            </div>
          </div>
        </div>
  `;
}
/*<tr>
                  <th scope="row">1</th>
                  <td>Lu 18:00 - 20:00</td>
                  <td>Otto</td>
                  <td>@mdo</td>
                  <td>Mark</td>
                  <td>Otto</td>
                  <td>@mdo</td>
                </tr>
                <tr>
                  <th scope="row">2</th>
                  <td>Jacob</td>
                  <td>Thornton</td>
                  <td>@fat</td>
                  <td>Jacob</td>
                  <td>Thornton</td>
                  <td>@fat</td>
                </tr>
                <tr>
                  <th scope="row">3</th>
                  <td>John</td>
                  <td>Doe</td>
                  <td>@social</td>
                  <td>John</td>
                  <td>Doe</td>
                  <td>@social</td>
                </tr>
                <tr>
                  <th scope="row">4</th>
                  <td>John</td>
                  <td>Doe</td>
                  <td>@social</td>
                  <td>John</td>
                  <td>Doe</td>
                  <td>@social</td>
                </tr>
                <tr>
                  <th scope="row">5</th>
                  <td>John</td>
                  <td>Doe</td>
                  <td>@social</td>
                  <td>John</td>
                  <td>Doe</td>
                  <td>@social</td>
                </tr> */
