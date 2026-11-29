
const programsData = [
  {
    title: "",
    subtitle: "",
    metaLeft: "Last Date to Apply:",
    metaRight: "",
    affiliatedHeading: "",
    affiliatedColleges: [
      "",
      "",
      "",
      "",
      ""
    ],
    programHeading: "",
    programs: [
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    campuses: "",
    buttonText: "View Advertisement",
    buttonLink: "#"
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
