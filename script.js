function startAnalysis() {
  const input = document.getElementById("resumeInput");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");
  const analysisSection = document.getElementById("analysisSection");
  const result = document.getElementById("result");

  if (!input.files.length) return alert("Please upload a resume.");

  analysisSection.style.display = "block";
  result.innerHTML = "";
  progressBar.style.width = "0%";
  let progress = 0;

  const interval = setInterval(() => {
    progress += 3;
    progressBar.style.width = progress + "%";
    progressText.innerText = `Analyzing... ${progress}%`;

    if (progress >= 100) {
      clearInterval(interval);
      const relevancy = Math.floor(Math.random() * 40) + 60;
      progressText.innerText = "Analysis Complete";
      result.innerHTML = `
        <div class="result-box">
          <h3>Relevancy Score: ${relevancy}%</h3>
          <p>${relevancy > 75 ? "Strong Match ✅" : "Moderate Match ⚙️"}</p>
          <button onclick="resetCandidate()">Upload Another</button>
        </div>`;
    }
  }, 100);
}

function resetCandidate() {
  document.getElementById("resumeInput").value = "";
  document.getElementById("analysisSection").style.display = "none";
}

function startCompanyAnalysis() {
  const cvInput = document.getElementById("cvInput");
  const jdInput = document.getElementById("jdInput");
  const result = document.getElementById("companyResult");
  if (!jdInput.files.length || !cvInput.files.length)
    return alert("Please upload both Job Description and Candidate CVs.");

  result.innerHTML = "<p class='loading'>Analyzing...</p>";
  setTimeout(() => {
    let html = `<table><tr><th>Candidate</th><th>Relevancy</th><th>Action</th></tr>`;
    for (let file of cvInput.files) {
      const relevancy = Math.floor(Math.random() * 40) + 60;
      html += `<tr><td>${file.name}</td><td>${relevancy}%</td><td><button onclick="removeRow(this)">Remove</button></td></tr>`;
    }
    html += `</table>`;
    result.innerHTML = html;
  }, 1800);
}

function removeRow(btn) {
  btn.closest("tr").remove();
}
