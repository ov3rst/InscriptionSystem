import {
  Clear,
  GeneratePersonalForm,
  NextForm,
  ValidatePersonalData,
} from "./PersonalData.js";
import {
  ClearSchedule,
  ConfirmationForm,
  GenerateScheduleForm,
  ValidateSchedule,
} from "./Schedule.js";

const d = document;
const popoverTriggerList = document.querySelectorAll(
  '[data-bs-toggle="popover"]'
);
const popoverList = [...popoverTriggerList].map(
  (popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl)
);
const content = d.getElementById("content");

d.addEventListener("click", (e) => {
  if (e.target.matches("#btn-clear")) {
    e.preventDefault();
    Clear();
  }
  if (e.target.matches("#btn-next")) {
    e.preventDefault();
    if (ValidatePersonalData()) NextForm(content);
  }

  if (e.target.matches("#btn-schedule")) {
    e.preventDefault();
    if (ValidateSchedule()) ConfirmationForm(content);
  }

  if (e.target.matches("#personal-data")) {
    GeneratePersonalForm(content);
    ClearSchedule();
  }

  if (e.target.matches("#schedule-data")) {
    GenerateScheduleForm(content);
  }

  if (e.target.matches("#btn-finish")) {
    location.reload();
  }
});
