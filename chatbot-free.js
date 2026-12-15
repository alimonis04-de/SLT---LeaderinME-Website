/* =================================
   SLT ASSISTANT - FREE VERSION
   No API key. No Cloudflare. No cost.
   Works with chatbot.css

   Add to every page, just before </body>:
   <link rel="stylesheet" href="./chatbot.css">
   <script src="./chatbot-free.js" defer></script>
================================= */

(function () {

    // =========================================
    // 1. EDIT THIS PART: questions and answers
    // keywords = words a student might type
    // answer   = what the assistant replies
    // =========================================
    const FAQ = [
        {
            keywords: ["hello", "hi", "hey", "salam", "assalam"],
            answer: "Hello! Welcome to the Student Lighthouse Team website. Ask me about our team, the 7 Habits, or how to use this site."
        },
        {
            keywords: ["what is slt", "lighthouse", "student lighthouse", "who are you", "about"],
            answer: "The Student Lighthouse Team (SLT) is a group of student leaders at Habib Public School. We believe everyone can be a leader, and we work on student leadership, community service, environmental action, and honesty."
        },
        {
            keywords: ["mission", "purpose", "goal", "why"],
            answer: "Our purpose is student leadership, community service, environmental action, and honesty and integrity. Visit the About Us page to read more."
        },
        {
            keywords: ["7 habits", "seven habits", "habits", "habit"],
            answer: "The 7 Habits are:\n1. Be Proactive\n2. Begin with the End in Mind\n3. Put First Things First\n4. Think Win-Win\n5. Seek First to Understand, Then to Be Understood\n6. Synergize\n7. Sharpen the Saw\n\nVisit The 7 Habits page for details."
        },
        {
            keywords: ["proactive"],
            answer: "Habit 1, Be Proactive, means you take responsibility for your choices and actions instead of blaming others."
        },
        {
            keywords: ["end in mind"],
            answer: "Habit 2, Begin with the End in Mind, means you decide where you want to go before you start, so you can make a plan."
        },
        {
            keywords: ["first things first"],
            answer: "Habit 3, Put First Things First, means you do the most important things before the less important ones."
        },
        {
            keywords: ["win-win", "win win"],
            answer: "Habit 4, Think Win-Win, means looking for solutions where everyone benefits, not just you."
        },
        {
            keywords: ["understand", "listen"],
            answer: "Habit 5, Seek First to Understand, Then to Be Understood, means you listen carefully to others before you explain your own ideas."
        },
        {
            keywords: ["synergize", "synergy", "teamwork"],
            answer: "Habit 6, Synergize, means working together as a team so the result is better than working alone."
        },
        {
            keywords: ["sharpen", "saw", "balance"],
            answer: "Habit 7, Sharpen the Saw, means taking care of your body, mind, heart, and spirit so you stay strong and balanced."
        },
        {
            keywords: ["team", "members", "meet", "who"],
            answer: "You can see our team members and what we do on the Meet The Team page."
        },
        {
            keywords: ["art", "gallery", "drawing", "painting", "artwork", "achievement"],
            answer: "Our Art Gallery page shows student artwork and achievements. Please take a look!"
        },
        {
            keywords: ["feedback", "contact", "email", "suggestion", "complain"],
            answer: "Click the gold Feedback button at the top of the page. It opens an email to our team coordinator."
        },
        {
            keywords: ["join", "member", "become", "apply"],
            answer: "To join the team, please speak to your class teacher or use the Feedback button to send us a message."
        },
        {
            keywords: ["school", "habib", "hps"],
            answer: "Habib Public School's official website is habibschools.edu.pk. This site belongs to the Student Lighthouse Team of the school."
        },
        {
            keywords: ["thank", "thanks", "shukriya"],
            answer: "You're welcome! Ask me anything else you like."
        }
    ];

    // What the assistant says when it finds no match
    const FALLBACK =
        "Sorry, I don't know that one yet. Try asking about the team, the 7 Habits, or the gallery. " +
        "You can also use the Feedback button to send us your question.";

    const WELCOME =
        "Hi! I'm the SLT assistant. Ask me about the Student Lighthouse Team, the 7 Habits, or this website.";

    // Quick buttons shown at the start
    const SUGGESTIONS = [
        "What is SLT?",
        "Explain the 7 Habits",
        "How can I give feedback?"
    ];

    // =========================================
    // 2. FINDING THE BEST ANSWER
    // =========================================
    function findAnswer(question) {
        const text = question.toLowerCase();
        let bestAnswer = FALLBACK;
        let bestScore = 0;

        FAQ.forEach(function (item) {
            let score = 0;
            item.keywords.forEach(function (word) {
                if (text.includes(word)) {
                    // longer keywords are more specific, so they count more
                    score += word.length;
                }
            });
            if (score > bestScore) {
                bestScore = score;
                bestAnswer = item.answer;
            }
        });

        return bestAnswer;
    }

    // =========================================
    // 3. BUILDING THE CHAT BOX (you can ignore this)
    // =========================================
    const launcher = document.createElement("button");
    launcher.className = "slt-chat-launcher";
    launcher.setAttribute("aria-label", "Open SLT assistant");
    launcher.innerHTML = '<i class="fa-solid fa-comments"></i>';

    const panel = document.createElement("section");
    panel.className = "slt-chat-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "SLT assistant chat");
    panel.innerHTML = `
        <div class="slt-chat-header">
            <img src="./transparant logo.png" alt="">
            <div class="slt-chat-title">
                <strong>SLT Assistant</strong>
                <small>Habib Public School</small>
            </div>
            <button class="slt-chat-close" aria-label="Close chat">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
        <div class="slt-chat-messages" aria-live="polite"></div>
        <div class="slt-chat-suggestions"></div>
        <form class="slt-chat-form">
            <input class="slt-chat-input" type="text" maxlength="200"
                   placeholder="Type your question..." aria-label="Your message" autocomplete="off">
            <button class="slt-chat-send" type="submit" aria-label="Send message">
                <i class="fa-solid fa-paper-plane"></i>
            </button>
        </form>`;

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    const messagesEl = panel.querySelector(".slt-chat-messages");
    const suggestionsEl = panel.querySelector(".slt-chat-suggestions");
    const form = panel.querySelector(".slt-chat-form");
    const input = panel.querySelector(".slt-chat-input");

    function addMessage(text, type) {
        const el = document.createElement("div");
        el.className = "slt-msg " + type;
        el.textContent = text;
        messagesEl.appendChild(el);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function send(text) {
        text = text.trim();
        if (!text) return;

        suggestionsEl.style.display = "none";
        addMessage(text, "user");
        input.value = "";

        // small delay so it feels like the bot is "thinking"
        setTimeout(function () {
            addMessage(findAnswer(text), "bot");
        }, 400);
    }

    function togglePanel(open) {
        panel.classList.toggle("open", open);
        if (open) input.focus();
    }

    addMessage(WELCOME, "bot");

    SUGGESTIONS.forEach(function (s) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = s;
        b.addEventListener("click", function () { send(s); });
        suggestionsEl.appendChild(b);
    });

    launcher.addEventListener("click", function () {
        togglePanel(!panel.classList.contains("open"));
    });
    panel.querySelector(".slt-chat-close").addEventListener("click", function () {
        togglePanel(false);
        launcher.focus();
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") togglePanel(false);
    });
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        send(input.value);
    });
})();