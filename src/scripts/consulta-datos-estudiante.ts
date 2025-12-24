document.addEventListener("DOMContentLoaded", () => {

});

const loadStudentCode = (): string => {
  const studentInputHTML = document.getElementById("studentCode") as HTMLInputElement;
  return studentInputHTML ? studentInputHTML.value.trim() : "";
}

const fetchDataStudent = (studentCode: string): Promise<Response> => {
  return fetch(
    `https://bthsanjulian.website:9013/api/estudiante`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `carnet=${encodeURIComponent(studentCode)}`,
    },
  ).then((response) => {
    return response;
  }).catch((error) => {
    throw new Error(error);
  });
}

const renderResults = async (response: Response) => {
  const resultsDialog = document.getElementById("results") as HTMLDialogElement;

  if (response.status === 404) {
    alert("Estudiante no encontrado");
    resultsDialog?.close();
    return;
  }

  const apiResponse = await response.json();
  if (apiResponse.data) {
    renderDataStudent(apiResponse.data);
    resultsDialog?.showModal();
  }
}

const renderDataStudent = ({ estudiante = '', ue = '', carrera = '', created_at = '', updated_at = '', correo = '', inscrito = 'f' }: any) => {
  document.getElementById("result-names")!.textContent = estudiante;
  document.getElementById("result-school")!.textContent = ue;
  document.getElementById("result-career")!.textContent = carrera;
  document.getElementById("result-reg-date")!.textContent = created_at;
  document.getElementById("result-update-date")!.textContent = updated_at;
  document.getElementById("result-email")!.textContent = correo;
  const $inscrito = document.getElementById("result-inscrito") as HTMLSpanElement;
  $inscrito.textContent = inscrito === 't' ? "Inscrito" : "No inscrito";

  $inscrito.classList.remove("text-emerald-500", "bg-emerald-100");
  $inscrito.classList.remove("text-red-500", "bg-red-100");
  const classInscrito: string[] = inscrito === 't' ? ["text-emerald-500", "bg-emerald-100"] : ["text-red-500", "bg-red-100"];
  $inscrito.classList.add(...classInscrito);
}

document.querySelector("form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const studentCode = loadStudentCode();

  if (studentCode === "") { return; }

  try {
    const response = await fetchDataStudent(studentCode);
    renderResults(response);
  } catch (error) {
    alert("Servidor fuera de servicio");
  }
});

document.getElementById("close-results")?.addEventListener("click", () => {
  const resultsDialog = document.getElementById("results") as HTMLDialogElement;
  resultsDialog?.close();
});
