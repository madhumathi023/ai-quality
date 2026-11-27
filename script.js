
/* ==========================================
   AI Prompt Quality Checker
   JavaScript functionality
========================================== */

// Get HTML elements
const promptInput = document.getElementById("promptInput");
const wordCount = document.getElementById("wordCount");

const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const errorMessage = document.getElementById("errorMessage");

const emptyState = document.getElementById("emptyState");
const analysisResults = document.getElementById("analysisResults");

const totalScore = document.getElementById("totalScore");
const rating = document.getElementById("rating");

const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");

const componentList = document.getElementById("componentList");
const componentCount = document.getElementById("componentCount");

const suggestionList = document.getElementById("suggestionList");


// ==========================================
// 1. Prompt components and keywords
// ==========================================

const components = [
    {
        name: "Role",
        keywords: [
            "act as",
            "role",
            "expert",
            "professional",
            "you are",
            "as a",
            "assume the role"
        ],
        suggestion:
            "Add a role to guide the AI. Example: Act as a professional teacher."
    },

    {
        name: "Task",
        keywords: [
            "task",
            "create",
            "write",
            "explain",
            "design",
            "develop",
            "generate",
            "build",
            "summarize",
            "analyze",
            "describe",
            "prepare",
            "make"
        ],
        suggestion:
            "Clearly explain what the AI should do. Example: Explain computer networks."
    },

    {
        name: "Context",
        keywords: [
            "context",
            "background",
            "for students",
            "college",
            "audience",
            "beginner",
            "purpose",
            "designed for",
            "first year",
            "target audience"
        ],
        suggestion:
            "Provide background information. Example: This explanation is for first-year college students."
    },

    {
        name: "Constraints",
        keywords: [
            "constraints",
            "constraint",
            "must",
            "should",
            "avoid",
            "only",
            "limited",
            "use simple",
            "do not",
            "don't",
            "without",
            "maximum",
            "minimum",
            "at least",
            "no more than"
        ],
        suggestion:
            "Add rules or limitations. Example: Use simple English and avoid complex terms."
    },

    {
        name: "Output Format",
        keywords: [
            "output format",
            "format",
            "table",
            "bullet points",
            "bullet point",
            "list",
            "json",
            "html",
            "css",
            "markdown",
            "paragraph",
            "structure",
            "code",
            "numbered points"
        ],
        suggestion:
            "Specify how the answer should look. Example: Present the answer in a table."
    }
];


// ==========================================
// 2. Update word count
// ==========================================

promptInput.addEventListener("input", function () {

    const text = promptInput.value.trim();

    // Count words separated by spaces or new lines
    const words = text === ""
        ? []
        : text.split(/\s+/);

    wordCount.textContent = words.length + " words";

    // Hide the error while the user is typing
    errorMessage.style.display = "none";
});


// ==========================================
// 3. Check prompt
// ==========================================

function checkPrompt() {

    const prompt = promptInput.value.trim();

    // Validate empty input
    if (prompt === "") {

        errorMessage.style.display = "block";

        // Hide old results
        analysisResults.hidden = true;
        emptyState.hidden = false;

        return;
    }

    errorMessage.style.display = "none";

    // Convert prompt to lowercase for case-insensitive detection
    const lowerPrompt = prompt.toLowerCase();

    let score = 0;
    let detectedComponents = 0;

    // Clear previous results
    componentList.innerHTML = "";
    suggestionList.innerHTML = "";

    // Check all five components
    components.forEach(function (component) {

        // Check whether any keyword is present
        const found = component.keywords.some(function (keyword) {

            return lowerPrompt.includes(keyword.toLowerCase());

        });

        // Add 20 marks for each detected component
        if (found) {

            score += 20;
            detectedComponents++;

        }

        // Create component result
        displayComponent(component.name, found);

        // Add suggestion for missing component
        if (!found) {

            displaySuggestion(
                component.name,
                component.suggestion
            );

        }

    });

    // Update score and rating
    totalScore.textContent = score;

    rating.textContent = getRating(score);

    // Update component count
    componentCount.textContent =
        detectedComponents + "/5 detected";

    // Update progress bar
    updateProgress(score);

    // Show results
    emptyState.hidden = true;
    analysisResults.hidden = false;

    // Show success message if all components are present
    if (detectedComponents === 5) {

        const successMessage = document.createElement("div");

        successMessage.className = "success-message";

        successMessage.textContent =
            "Excellent! Your prompt contains all five components. " +
            "Keep practicing to write clear and effective AI prompts.";

        suggestionList.appendChild(successMessage);

    }

    // Scroll to results smoothly
    document.getElementById("resultCard").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// 4. Display detected or missing component
// ==========================================

function displayComponent(name, found) {

    const item = document.createElement("div");

    // Apply green or red styling
    item.className = found
        ? "component-item detected"
        : "component-item missing";

    const componentName = document.createElement("span");

    componentName.textContent = name;

    const status = document.createElement("span");

    status.className = "component-status";

    // Green tick or red cross
    status.textContent = found ? "✓" : "✗";

    // Add accessible status description
    status.setAttribute(
        "aria-label",
        found ? "Detected" : "Missing"
    );

    item.appendChild(componentName);
    item.appendChild(status);

    componentList.appendChild(item);

}


// ==========================================
// 5. Display improvement suggestion
// ==========================================

function displaySuggestion(name, message) {

    const suggestion = document.createElement("div");

    suggestion.className = "suggestion";

    const title = document.createElement("strong");

    title.textContent = "Missing: " + name;

    const description = document.createElement("p");

    description.textContent = message;

    suggestion.appendChild(title);
    suggestion.appendChild(description);

    suggestionList.appendChild(suggestion);

}


// ==========================================
// 6. Calculate prompt rating
// ==========================================

function getRating(score) {

    if (score === 100) {
        return "Excellent";
    }

    if (score === 80) {
        return "Very Good";
    }

    if (score === 60) {
        return "Good";
    }

    if (score === 40) {
        return "Average";
    }

    return "Needs Improvement";

}


// ==========================================
// 7. Animate progress bar
// ==========================================

function updateProgress(score) {

    // Reset progress before starting animation
    progressBar.style.width = "0%";

    progressLabel.textContent = score + "%";

    // Allow the browser to apply the reset first
    requestAnimationFrame(function () {

        requestAnimationFrame(function () {

            progressBar.style.width = score + "%";

        });

    });

}


// ==========================================
// 8. Load sample prompt
// ==========================================

function loadSample() {

    promptInput.value =
        "Act as a professional computer science teacher. " +
        "Explain computer networks to first-year college students. " +
        "The students are beginners and need a simple explanation. " +
        "Use simple English and avoid complex technical terms. " +
        "Include three important uses and present the answer " +
        "in bullet points.";

    // Update word count
    promptInput.dispatchEvent(new Event("input"));

    // Hide error
    errorMessage.style.display = "none";

    // Hide previous results until checked
    analysisResults.hidden = true;
    emptyState.hidden = false;

    // Focus the prompt area
    promptInput.focus();

}


// ==========================================
// 9. Clear all fields and results
// ==========================================

function clearAll() {

    // Clear prompt
    promptInput.value = "";

    // Reset word count
    wordCount.textContent = "0 words";

    // Hide error message
    errorMessage.style.display = "none";

    // Reset score
    totalScore.textContent = "0";

    // Reset rating
    rating.textContent = "Needs Improvement";

    // Reset progress bar
    progressBar.style.width = "0%";

    progressLabel.textContent = "0%";

    // Reset component count
    componentCount.textContent = "0/5 detected";

    // Clear generated results
    componentList.innerHTML = "";
    suggestionList.innerHTML = "";

    // Return to empty state
    analysisResults.hidden = true;
    emptyState.hidden = false;

    // Move cursor to text area
    promptInput.focus();

}


// ==========================================
// 10. Button event listeners
// ==========================================

// Check Prompt button
checkBtn.addEventListener("click", checkPrompt);

// Load Sample button
sampleBtn.addEventListener("click", loadSample);

// Clear button
clearBtn.addEventListener("click", clearAll);
