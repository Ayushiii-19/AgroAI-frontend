const API_URL = "https://agroai-backend-1-08u7.onrender.com/predict";

const form = document.getElementById("uploadForm");
const result = document.getElementById("result");
const treatmentBox = document.getElementById("treatment");
const previewImage = document.getElementById("previewImage");
const fileInput = document.getElementById("fileInput");

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (file) {
    previewImage.src = URL.createObjectURL(file);
    previewImage.style.display = "block";
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  result.innerHTML = "⏳ Processing...";
  treatmentBox.style.display = "none";

  const formData = new FormData();
  formData.append("file", fileInput.files[0]);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      throw new Error("Server Error");
    }

    const data = await response.json();

    result.innerHTML = `
      🌱 <b>Disease:</b> ${data.disease}<br>
      📊 <b>Confidence:</b> ${data.confidence}%
    `;

    treatmentBox.style.display = "block";
    treatmentBox.innerHTML = `
      🧪 <b>Treatment Recommendation:</b><br>
      • Use organic fungicide spray<br>
      • Avoid over-watering<br>
      • Ensure proper sunlight<br>
      • Remove infected leaves
    `;

  } catch (error) {
    result.innerHTML = "❌ Server not responding";
  }
});
