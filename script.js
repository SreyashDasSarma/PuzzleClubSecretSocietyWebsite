
/* ==========================================
   THE ORDER - MAIN WEBSITE SCRIPT
   ========================================== */

// OFFICIAL EVENT RELEASE DATE
// April 3, 2027 - 1:00 PM Eastern Daylight Time

const RELEASE_DATE = new Date("2027-04-03T13:00:00-04:00");

// ==========================================
// PUZZLE ANSWERS
// Replace these placeholders with your answers.
// ==========================================

const PUZZLE_ANSWERS = {
    puzzle1: "255",
    puzzle2: "flwr",
    puzzle3: "operative",
    puzzle4: "81712",
    puzzle5: "03042006"
};

// FINAL METAPUZZLE ANSWERS

const FINAL_ANSWERS = {
    id: "255flwr",
    password: "operative81712",
    passkey: "03042006"
};

// ==========================================
// LOCAL STORAGE
// ==========================================

const STORAGE_KEY = "theOrderHuntData";

function getData() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
            teamName: "",
            completed: [],
            finalAttempts: 0,
            won: false
        };
    } catch {
        return {
            teamName: "",
            completed: [],
            finalAttempts: 0,
            won: false
        };
    }
}

function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ==========================================
// EVENT STATUS
// ==========================================

function isEventActive() {
    return Date.now() >= RELEASE_DATE.getTime();
}

// ==========================================
// COUNTDOWN
// ==========================================

function updateCountdown() {
    const countdown = document.getElementById("countdown");

    if (!countdown) return;

    const remaining = RELEASE_DATE.getTime() - Date.now();

    if (remaining <= 0) {
        countdown.innerHTML = "THE HUNT HAS BEGUN";
        return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    countdown.textContent =
        `${days}D : ${hours}H : ${minutes}M : ${seconds}S`;
}

function updateEventDisplay() {
    const locked = document.getElementById("pre-event");
    const active = document.getElementById("event-active");

    if (!locked || !active) return;

    if (isEventActive()) {
        locked.hidden = true;
        active.hidden = false;
    } else {
        locked.hidden = false;
        active.hidden = true;
    }
}

// ==========================================
// ENTRANCE INFORMATION RELEASE
// ==========================================

function updateEntranceDisplay() {

    const entranceLocked =
        document.getElementById("entrance-locked");

    const entranceReleased =
        document.getElementById("entrance-released");

    if (!entranceLocked || !entranceReleased) return;

    entranceLocked.hidden = isEventActive();
    entranceReleased.hidden = !isEventActive();

}

// ==========================================
// PUZZLE SUBMISSIONS
// ==========================================

function submitPuzzle(puzzleId) {
    if (!isEventActive()) {
        alert("ACCESS DENIED: THE HUNT HAS NOT BEGUN.");
        return;
    }

    const data = getData();

    if (data.completed.includes(puzzleId)) {
        alert("THIS PUZZLE HAS ALREADY BEEN COMPLETED.");
        return;
    }

    const input = document.getElementById("answer-" + puzzleId);

    if (!input) return;

    const answer = input.value.trim().toLowerCase();
    const correctAnswer = PUZZLE_ANSWERS[puzzleId].trim().toLowerCase();

    if (answer === correctAnswer) {
        data.completed.push(puzzleId);
        saveData(data);

        alert("CORRECT. EXAMINATION COMPLETED.");

        input.value = "";
        updatePuzzleDisplay();
    } else {
        alert("INCORRECT ANSWER. TRY AGAIN.");
    }
}

// ==========================================
// PUZZLE PROGRESS
// ==========================================

function updatePuzzleDisplay() {
    const data = getData();

    for (let i = 1; i <= 5; i++) {
        const id = "puzzle" + i;
        const status = document.getElementById("status-" + id);

        if (status) {
            status.textContent = data.completed.includes(id)
                ? "COMPLETED"
                : "INCOMPLETE";
        }
    }

    const progress = document.getElementById("progress");

    if (progress) {
        progress.textContent =
            `${data.completed.length} / 5 TRIALS COMPLETED`;
    }

    const finalSection = document.getElementById("final-section");

    if (finalSection) {
        finalSection.hidden = data.completed.length !== 5;
    }
}

// ==========================================
// FINAL METAPUZZLE
// ==========================================

function submitFinal() {
    if (!isEventActive()) {
        alert("ACCESS DENIED: THE HUNT HAS NOT BEGUN.");
        return;
    }

    const data = getData();

    if (data.completed.length !== 5) {
        alert("COMPLETE ALL FIVE TRIALS FIRST.");
        return;
    }

    if (data.won) {
        alert("YOUR TEAM HAS ALREADY COMPLETED INITIATION.");
        return;
    }

    if (data.finalAttempts >= 5) {
        alert("ACCESS DENIED: NO ATTEMPTS REMAINING.");
        return;
    }

    const id = document.getElementById("final-id").value.trim();
    const password = document.getElementById("final-password").value.trim();
    const passkey = document.getElementById("final-passkey").value.trim();

    // One submission checks all three credentials.
    data.finalAttempts++;

    const correct =
        id.toLowerCase() === FINAL_ANSWERS.id.toLowerCase() &&
        password.toLowerCase() === FINAL_ANSWERS.password.toLowerCase() &&
        passkey.toLowerCase() === FINAL_ANSWERS.passkey.toLowerCase();

    if (correct) {
        data.won = true;
        saveData(data);

        document.getElementById("final-result").textContent =
            "INITIATION COMPLETE. YOUR TEAM HAS BEEN ACCEPTED INTO THE ORDER.";

        updateFinalDisplay();
        return;
    }

    saveData(data);

    document.getElementById("final-result").textContent =
        "AUTHENTICATION FAILED. CHECK YOUR CREDENTIALS.";

    updateFinalDisplay();
}

// ==========================================
// FINAL ATTEMPT DISPLAY
// ==========================================

function updateFinalDisplay() {
    const data = getData();

    const attempts = document.getElementById("attempts");

    if (attempts) {
        attempts.textContent =
            `${5 - data.finalAttempts} / 5 ATTEMPTS REMAINING`;
    }

    const button = document.getElementById("final-submit");

    if (button) {
        button.disabled = data.finalAttempts >= 5 || data.won;
    }

    const result = document.getElementById("final-result");

    if (result && data.won) {
        result.textContent =
            "INITIATION COMPLETE. YOUR TEAM HAS BEEN ACCEPTED INTO THE ORDER.";
    }
}

// ==========================================
// TEAM REGISTRATION - LOCAL DEMO
// ==========================================

function createTeam() {
    const input = document.getElementById("team-name");

    if (!input || !input.value.trim()) {
        alert("PLEASE ENTER A TEAM NAME.");
        return;
    }

    const data = getData();

    data.teamName = input.value.trim();

    saveData(data);

    alert("TEAM CREATED: " + data.teamName);

    updateTeamDisplay();
}

function updateTeamDisplay() {
    const data = getData();

    const name = document.getElementById("team-display");

    if (name) {
        name.textContent = data.teamName || "AWAITING REGISTRATION";
    }
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    updateCountdown();
    updateEventDisplay();
    updateEntranceDisplay();
    updatePuzzleDisplay();
    updateFinalDisplay();
    updateTeamDisplay();

    // Update countdown every second.
    setInterval(function () {
        updateCountdown();
        updateEventDisplay();
        updateEntranceDisplay();
    }, 1000);

});


/* ==========================================
   THE ORDER - SUPABASE AUTHENTICATION
   ========================================== */

// MEMBER REGISTRATION

async function registerMember() {

    const name = document.getElementById("member-name").value.trim();
    const email = document.getElementById("member-email").value.trim();
    const username = document.getElementById("member-username").value.trim();
    const password = document.getElementById("member-password").value;

    const message = document.getElementById("register-message");

    if (!name || !email || !username || !password) {
        message.textContent = "PLEASE COMPLETE ALL FIELDS.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "PASSWORD MUST BE AT LEAST 8 CHARACTERS.";
        return;
    }

    message.textContent = "PROCESSING APPLICATION...";

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                full_name: name,
                username: username
            }
        }
    });

    if (error) {
        message.textContent = error.message;
        return;
    }

    if (data.session) {
        window.location.href = "dashboard.html";
    } else {
        message.textContent =
            "APPLICATION RECEIVED. CHECK YOUR EMAIL TO CONFIRM YOUR ACCOUNT.";
    }
}


// MEMBER LOGIN

async function loginMember() {

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    const message = document.getElementById("login-message");

    if (!email || !password) {
        message.textContent = "ENTER YOUR EMAIL AND PASSWORD.";
        return;
    }

    message.textContent = "VERIFYING CREDENTIALS...";

    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

    if (error) {
        message.textContent = "ACCESS DENIED: " + error.message;
        return;
    }

    window.location.href = "dashboard.html";
}


// CHECK IF MEMBER IS LOGGED IN

async function requireLogin() {

    const { data, error } =
        await supabaseClient.auth.getSession();

    if (error || !data.session) {
        window.location.href = "login.html";
        return null;
    }

    return data.session.user;
}


// MEMBER DASHBOARD

async function loadDashboard() {

    const user = await requireLogin();

    if (!user) return;

    const name = user.user_metadata.full_name ||
                 user.user_metadata.username ||
                 user.email;

    const memberName = document.getElementById("dashboard-name");

    if (memberName) {
        memberName.textContent = name.toUpperCase();
    }

    const emailDisplay = document.getElementById("dashboard-email");

    if (emailDisplay) {
        emailDisplay.textContent = user.email;
    }
}


// MEMBER LOGOUT

async function logoutMember() {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert("LOGOUT FAILED: " + error.message);
        return;
    }

    window.location.href = "index.html";
}
