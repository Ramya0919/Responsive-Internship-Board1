
// SEARCH AND FILTER INTERNSHIPS
function filterJobs() {
    const search = document.getElementById("search").value.toLowerCase().trim();
    const category = document.getElementById("category").value;
    const location = document.getElementById("location").value.toLowerCase();

    const cards = document.querySelectorAll(".card");
    let visibleCount = 0;

    cards.forEach(function(card) {
        const text = card.innerText.toLowerCase();

        const searchMatch = text.includes(search);

        let categoryMatch = true;

        if (category === "python") {
            categoryMatch = text.includes("python");
        } else if (category === "data") {
            categoryMatch = text.includes("data");
        } else if (category === "ai") {
            categoryMatch = text.includes("ai / ml");
        }

        const locationMatch =
            location === "all" || text.includes(location);

        if (searchMatch && categoryMatch && locationMatch) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display =
        visibleCount === 0 ? "block" : "none";
}

// SEARCH BUTTON
function searchJobs() {
    filterJobs();
}

// APPLY NOW BUTTON
function applyNow(job) {
    const application = document.getElementById("application");

    document.getElementById("jobName").value = job;
    document.getElementById("message").innerText = "";

    application.style.display = "block";

    application.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// SUBMIT APPLICATION
async function submitApplication(event) {
    event.preventDefault();

    const message = document.getElementById("message");

    const application = {
        job: document.getElementById("jobName").value,
        name: document.getElementById("applicantName").value.trim(),
        email: document.getElementById("email").value.trim(),
        college: document.getElementById("college").value.trim()
    };

    if (!application.name || !application.email || !application.college) {
        message.innerText = "Please fill all the details.";
        return;
    }

    message.innerText = "Submitting application...";

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
        const response = await fetch("http://127.0.0.1:5000/apply", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(application),
            signal: controller.signal
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Application failed");
        }

        message.innerText = "Application saved successfully!";

        document.getElementById("applicationForm").reset();

    } catch (error) {
        console.error("Submission Error:", error);

        if (error.name === "AbortError") {
            message.innerText = "Server response timeout. Check Flask server.";
        } else {
            message.innerText = "Connection failed: " + error.message;
        }

    } finally {
        clearTimeout(timeout);
    }
}
