const jobsData = [
    {
    organization: "National Electric Power Regulatory Authority",
    title: "Driver",
    requirements: "Primary, Valid LTV Driving Licence, DOMICILE of Balocistan",
    deadline: "Walk-In Interview 04-Dec-26",
    location: "Islamabad",
    vacancies: "01",
    experience: "----",
    ageLimit: "18--30 Years",
    link: "https://epaper.dawn.com/Advt.php?StoryImage=29_11_2026_005_010"
  },
    {
    organization: "National Electric Power Regulatory Authority",
    title: "Security Guard",
    requirements: "Primary, DOMICILE of Balocistan",
    deadline: "Walk-In Interview 03-Dec-26",
    location: "Islamabad",
    vacancies: "01",
    experience: "----",
    ageLimit: "18--30 Years",
    link: "https://epaper.dawn.com/Advt.php?StoryImage=29_11_2026_005_010"
  },
    {
    organization: "National Electric Power Regulatory Authority",
    title: "Aaya (Female On.y!",
    requirements: "Primary, DOMICILE of Balocistan",
    deadline: "Walk-In Interview 03-Dec-26",
    location: "Islamabad",
    vacancies: "01",
    experience: "----",
    ageLimit: "18--30 Years",
    link: "https://epaper.dawn.com/Advt.php?StoryImage=29_11_2026_005_010"
  },
  {
    organization: "National Electric Power Regulatory Authority",
    title: "Dispatch Rider",
    requirements: "Matric, Valid Motorcycle Driving Licence, DOMICILE of Balocistan",
    deadline: "Walk-In Interview 02-Dec-26",
    location: "Islamabad",
    vacancies: "01",
    experience: "----",
    ageLimit: "18--30 Years",
    link: "https://epaper.dawn.com/Advt.php?StoryImage=29_11_2026_005_010"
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
