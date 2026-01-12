function loadProjects() {
  fetch("/projects")
    .then(res => res.json())
    .then(data => {
      const div = document.getElementById("projects");
      div.innerHTML = "";

      data.forEach(project => {
        let html = `<h3>${project.name}</h3>`;
        html += `
          <input type="text" id="task-${project.id}" placeholder="New task" />
          <button onclick="addTask(${project.id})">Add Task</button>
          <ul>
        `;

        project.tasks.forEach(t => {
          html += `<li>${t}</li>`;
        });

        html += "</ul>";
        div.innerHTML += html;
      });
    });
}

function createProject() {
  const name = document.getElementById("projectName").value;

  fetch("/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name })
  })
    .then(res => res.json())
    .then(() => {
      document.getElementById("projectName").value = "";
      loadProjects();
    });
}

function addTask(projectId) {
  const task = document.getElementById(`task-${projectId}`).value;

  fetch(`/projects/${projectId}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task })
  })
    .then(() => loadProjects());
}

loadProjects();