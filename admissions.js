const programsData = [
    {
    title: "Cadet College Petaro, Jamshoro",
    subtitle: "Admissions 2027",
    metaLeft: "Last Date to Apply:",
    metaRight: "31-Dec-26",
    affiliatedHeading: "Eligibility",
    affiliatedColleges: [
      "Matric System",
      "Hyderabad and Federal Board",
      "and",
      "Cambridge System",
      ""
    ],
    programHeading: "",
    programs: [
      "Class VII",
      "Class VIII",
      "Class O-I"
    ],
    campuses: "",
    buttonText: "View Advertisement",
    buttonLink: "https://epaper.dawn.com/Advt.php?StoryImage=29_11_2026_005_009"
  },
    {
    title: "Liaqat University of Medical and Health Science, Jamshoro",
    subtitle: "FCPS Cources",
    metaLeft: "Last Date to Apply:",
    metaRight: "07-Dec-2026",
    affiliatedHeading: "Affiliated Colleges",
    affiliatedColleges: [
      "Bilawal Medical College",
      "Liaqat Institute of Health Sciences",
      "Shaheed Mohtarma Benazir Bhutto Medical College",
      "",
      ""
    ],
    programHeading: "",
    programs: [
      "Anaesthesiology",
      "Anatomy",
      "Cardiology",
      "Dermatology",
      "ENT",
      "Emergency Medicine",
      "Gastroenterology", 
      "General Medicine",
      "General Surgery",
      "Gynae and Obst",
      "Haematology",
      "Histopathology",
      "Microbiology",
      "Nephrology", 
      "Neurology",
      "Neurosurgery",
      "Operative Dentistry",
      "Ophthalmology",
      "Oral and Maxillofacial Surgery",
      "Orthodontics",
      "Orthopaedics",
      "Paediatrics", 
      "Paediatrics Surgery",
      "Plastic Surgery",
      "Prosthodontics",
      "Psychiatry",
      "Pulmonology",
      "Radio Diagnosis",
      "Urology"
    ],
    campuses: "",
    buttonText: "View Advertisement",
    buttonLink: "https://epaper.dawn.com/Advt.php?StoryImage=21_11_2026_004_006"
  },
        {
    title: "Liaqat University of Medical and Health Science, Jamshoro",
    subtitle: "CPSP Cources",
    metaLeft: "Last Date to Apply:",
    metaRight: "07-Dec-2026",
    affiliatedHeading: "Affiliated Colleges",
    affiliatedColleges: [
      "Bilawal Medical College",
      "Liaqat Institute of Health Sciences",
      "Shaheed Mohtarma Benazir Bhutto Medical College",
      "",
      ""
    ],
    programHeading: "",
    programs: [
      "Infectious Diseases",
      "Critical Care Medicine",
      "Neonatal Paediatrics",
      "Endocrinology and Diabetes",
      "Interventional Cardiology",
      "Breast Surgery",
      "Urogynaecology", 
      "Vitreoretinal Ophthalmology"
    ],
    campuses: "",
    buttonText: "View Advertisement",
    buttonLink: "https://epaper.dawn.com/Advt.php?StoryImage=21_11_2026_004_006"
  },
    {
    title: "Liaqat University of Medical and Health Science, Jamshoro",
    subtitle: "MS Cources",
    metaLeft: "Last Date to Apply:",
    metaRight: "07-Dec-2026",
    affiliatedHeading: "Affiliated Colleges",
    affiliatedColleges: [
      "Bilawal Medical College",
      "Liaqat Institute of Health Sciences",
      "Shaheed Mohtarma Benazir Bhutto Medical College",
      "",
      ""
    ],
    programHeading: "",
    programs: [
      "ENT",
      "General Surgery",
      "Gynaecology and Obstetrics",
      "Neurosurgery",
      "Ophthalmology",
      "Orthopaedics",
      "Plastic Surgery",
      "Urology"
    ],
    campuses: "",
    buttonText: "View Advertisement",
    buttonLink: "https://epaper.dawn.com/Advt.php?StoryImage=21_11_2026_004_006"
  },
  {
    title: "Liaqat University of Medical and Health Science, Jamshoro",
    subtitle: "MD Cources",
    metaLeft: "Last Date to Apply:",
    metaRight: "07-Dec-2026",
    affiliatedHeading: "Affiliated Colleges",
    affiliatedColleges: [
      "Bilawal Medical College",
      "Liaqat Institute of Health Sciences",
      "Shaheed Mohtarma Benazir Bhutto Medical College",
      "",
      ""
    ],
    programHeading: "",
    programs: [
      "Cardiology",
      "Gastroenterology",
      "General Medicine",
      "Neulology",
      "Psychiatry",
      "Paediatrics",
      "Forensic Medicine",
      "Oral and Maxillofacial Surgery"
    ],
    campuses: "",
    buttonText: "View Advertisement",
    buttonLink: "https://epaper.dawn.com/Advt.php?StoryImage=21_11_2026_004_006"
  },
];

function renderProgramCards(data) {
  const container = document.getElementById("cards-container");

  container.innerHTML = data.map((card) => {
    const collegesHeadingText = card.affiliatedHeading !== undefined
      ? card.affiliatedHeading
      : "Affiliated Colleges:";

    const collegesHTML = card.affiliatedColleges && card.affiliatedColleges.length > 0
      ? `
        <div class="meta-strip">
          ${collegesHeadingText ? `<span>${collegesHeadingText}</span>` : ""}
          <span>
            <ul>
              ${card.affiliatedColleges.map(college => `<li>${college}</li>`).join("")}
            </ul>
          </span>
        </div>
      `
      : "";

    const headingHTML = card.programHeading
      ? `<li class="program-list-heading">${card.programHeading}</li>`
      : "";

    const campusesHTML = card.campuses
      ? `<p class="campuses"><strong>Campuses:</strong> ${card.campuses}</p>`
      : "";

    return `
      <article class="program-card">
        <div>
          <div class="card-header">
            <div class="track-row">
              <h2 class="track-title">${card.title}</h2>
            </div>
            <div class="uni-subtitle">${card.subtitle}</div>
            <div class="meta-strip">
              <span>${card.metaLeft}</span>
              <span>${card.metaRight}</span>
            </div>
            ${collegesHTML}
          </div>

          <div class="program-list-box">
            <ul class="program-list">
              ${headingHTML}
              ${card.programs.map(prog => `<li>${prog}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="card-footer">
          ${campusesHTML}
          <a href="${card.buttonLink}" target="_blank" rel="noopener noreferrer" class="apply-btn">
            ${card.buttonText}
          </a>
        </div>
      </article>
    `;
  }).join("");
}

renderProgramCards(programsData);
