const jobsData = [
  {
    organization: "",
    title: "",
    requirements: "",
    deadline: "",
    location: "",
    vacancies: "",
    experience: "",
    ageLimit: "",
    link: ""
  },

];

const container = document.getElementById("jobs-container");

container.innerHTML = jobsData.map(job => `
  <div class="card">
    <div class="row-list">
      <div class="row-item"><span>Organization:</span>
        <span>${job.organization}</span>
      </div>
      <div class="row-item"><span>Job Title:</span>
        <span>${job.title}</span>
      </div>
      <div class="row-item"><span>Requirements:</span>
        <span>${job.requirements}</span>
      </div>
      <div class="row-item"><span>Deadline:</span>
        <span>${job.deadline}</span>
      </div>
      <div class="details-grid">
        <div class="detail-item"><strong>Location:</strong>
          ${job.location}</div>
        <div class="detail-item"><strong>Vacancies:</strong>
          ${job.vacancies || "----"}</div>
        <div class="detail-item"><strong>Experience:</strong>
          ${job.experience || "----"}</div>
        <div class="detail-item"><strong>Age Limit:</strong>
          ${job.ageLimit || "----"}</div>
      </div>
      <a href="${job.link}"
        class="visit-btn" target="_blank" rel="noopener noreferrer">
        View Advertisement <span>&#8599;</span>
      </a>
    </div>
  </div>
`).join("");
