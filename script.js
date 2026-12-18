
const sourceText = document.getElementById("sourceText");
const wordCount = document.getElementById("wordCount");
const summaryResult = document.getElementById("summaryResult");
const resultActions = document.getElementById("resultActions");

let currentSummary = "";

// WORD COUNT
sourceText.addEventListener("input", () => {
  const words = sourceText.value.trim()
    ? sourceText.value.trim().split(/\s+/).length
    : 0;

  wordCount.textContent = `${words} words`;
});

// CLEAR INPUT
document.getElementById("clearBtn").addEventListener("click", () => {
  sourceText.value = "";
  wordCount.textContent = "0 words";
  summaryResult.innerHTML = `
    <div class="empty-state">
      <div>✧</div>
      <h3>Your insights will appear here</h3>
      <p>Enter content and generate a summary to get started.</p>
    </div>`;
  resultActions.classList.add("hidden");
});

// INPUT TABS
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t =>
      t.classList.remove("active")
    );

    tab.classList.add("active");

    const mode = tab.dataset.mode;

    document.getElementById("textInput")
      .classList.toggle("hidden", mode !== "text");

    document.getElementById("pdfInput")
      .classList.toggle("hidden", mode !== "pdf");

    document.getElementById("urlInput")
      .classList.toggle("hidden", mode !== "url");
  });
});

// PDF SELECTION
document.getElementById("pdfFile").addEventListener("change", event => {
  const file = event.target.files[0];

  document.getElementById("pdfName").textContent =
    file ? "Selected: " + file.name : "";
});

// DEMO SUMMARIZER
// This is a basic extractive demo, not an AI model.
function createDemoSummary(text, style, length) {
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];

  const factors = {
    short: 2,
    medium: 4,
    long: 6
  };

  const count = Math.min(
    sentences.length,
    factors[length]
  );

  let selected = sentences.slice(0, count);

  if (style === "bullet") {
    return selected.map(s => "• " + s.trim()).join("\n\n");
  }

  if (style === "detailed") {
    return sentences.slice(0, Math.min(sentences.length, 8))
      .map(s => s.trim()).join(" ");
  }

  return selected.map(s => s.trim()).join(" ");
}

// GENERATE SUMMARY
document.getElementById("generateBtn").addEventListener("click", () => {
  const activeTab = document.querySelector(".tab.active").dataset.mode;

  if (activeTab !== "text") {
    alert("PDF and URL summarization will be enabled after backend integration.");
    return;
  }

  const text = sourceText.value.trim();

  if (!text) {
    alert("Please enter some text first!");
    return;
  }

  if (text.split(/\s+/).length < 10) {
    alert("Please enter at least 10 words.");
    return;
  }

  const style = document.getElementById("summaryStyle").value;
  const length = document.getElementById("summaryLength").value;

  currentSummary = createDemoSummary(text, style, length);

  summaryResult.textContent = currentSummary;
  resultActions.classList.remove("hidden");

  document.getElementById("resultPanel")
    .scrollIntoView({ behavior: "smooth" });
});

// COPY SUMMARY
document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(currentSummary);
    alert("Summary copied successfully!");
  } catch {
    alert("Copy failed. Please copy the text manually.");
  }
});

// DOWNLOAD SUMMARY
document.getElementById("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([currentSummary], {
    type: "text/plain"
  });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "SUMMARIX-AI-Summary.txt";
  link.click();

  URL.revokeObjectURL(link.href);
});

// ABOUT
function showAbout() {
  alert(
    "SUMMARIX AI\n\n" +
    "An intelligent text and document summarization platform.\n\n" +
    "Transform lengthy content into clear, intelligent insights."
  );
}
