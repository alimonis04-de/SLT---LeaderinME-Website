// /* =================================
//    SLT ASSISTANT - FREE VERSION
//    No API key. No Cloudflare. No cost.
//    Works with chatbot.css

//    Add to every page, just before </body>:
//    <link rel="stylesheet" href="./chatbot.css">
//    <script src="./chatbot-free.js" defer></script>
// ================================= */

// (function () {

//     // =========================================
//     // 1. EDIT THIS PART: questions and answers
//     // keywords = words a student might type
//     // answer   = what the assistant replies
//     // =========================================
//     const FAQ = [
//         {
//             keywords: ["hello", "hi", "hey", "salam", "assalam"],
//             answer: "Hello! Welcome to the SLT - Student Lighthouse Team Website. Ask me about Leader in Me,Ask me about our team, the 7 Habits, or how to use this site."
//         },
//         {
//             keywords: ["hello", "hi", "hey", "salam", "assalam"],
//             answer: "Hello! Welcome to the SLT - Student Lighthouse Team Website. Ask me about Leader in Me,Ask me about our team, the 7 Habits, or how to use this site."
//         },
//         {
//     keywords: [
//         "team",
//         "slt team",
//         "team members",
//         "who are the team members",
//         "meet our team",
//         "school leadership team",
//         "principal",
//         "coordinator",
//         "slt leader",
//         "who created the website",
//         "website developer",
//         "web developer",
//         "qazi ali monis",
//         "mr minhas tajani",
//         "tajani",
//         "minhas",
//         "ms neha khan",
//         "ms neha",
//         "neha",
//         "rohaan",
//         "rohaan raza"
//     ],

//     answer: `Meet the team behind the Student Lighthouse Team (SLT) at Habib Public School:

//     1. Mr. Minhas Tajani – Principal of Habib Public School, providing overall school leadership.

//     2. Ms. Neha Khan – SLT Coordinator, supporting and guiding the team's activities.

//     3. Mr. Rohaan Raza – SLT Member and Coordinator of the Leadership Program, helping promote leadership development.

//     4. Qazi Ali Monis – SLT Leader in Me Web Developer and Multidisciplinary Artist. He is a young software engineer who contributed his technical, artistic, and creative skills to develop the SLT website and promote the Leader in Me initiative.

//     Together, they contribute to building a culture of leadership, creativity, and excellence at Habib Public School.`
// },
//         {
//             keywords: ["what is slt", "lighthouse", "student lighthouse", "who are you", "about"],
//             answer: "The Student Lighthouse Team (SLT) is a group of student leaders at Habib Public School. We believe everyone can be a leader, and we work on student leadership, community service, environmental action, and honesty."
//         },
//         {
//             keywords: ["tell me about leader in me", "lim", "success", "growth", "about"],
//             answer: "Leader in Me is a leadership and personal development program that helps students discover their strengths, build confidence, and develop essential life skills. Based on the 7 Habits of Highly Effective People, it teaches us to take responsibility, set goals, manage time, communicate effectively, work as a team, and make positive decisions. It transforms us into proactive, confident, and responsible individuals who lead themselves first and inspire others through their actions. By developing these habits, we become better students, stronger leaders, and more prepared for lifelong success."
//         },
//         {
//             keywords: ["Who created the Leader in Me website?", "Qazi Ali Monis", "qazi", "ali", "monis", "Artist", "Software developer", "software engineer", "Website Creator & Developer", "Web Design & Development", "created", "Creative Vision", "Artistic Skills", "Leader in Me Promotion", "Digital Innovation", "Leadership & Creativity", "Young Software Engineer", "Multidisciplinary Artist", "web developer" ],
//             answer: "The Leader in Me website was created by Qazi Ali Monis, a member of the Student Lighthouse Team at Habib Public School. He is a young software engineer and multidisciplinary artist who combines his technical expertise with artistic creativity. He contributed his programming, design, and artistic skills to promote the Leader in Me initiative and bring the school's leadership vision to life through a digital platform.\nIf You are interested to know about him explore his projects https://github.com/alimonis04-de"
//         },
//         {
//             keywords: ["mission", "purpose", "goal", "why"],
//             answer: "Our purpose is student leadership, community service, environmental action, and honesty and integrity. Visit the About Us page to read more."
//         },
//         {
//             keywords: ["7 habits", "seven habits", "habits", "habit"],
//             answer: "The 7 Habits are:\n1. Be Proactive\n2. Begin with the End in Mind\n3. Put First Things First\n4. Think Win-Win\n5. Seek First to Understand, Then to Be Understood\n6. Synergize\n7. Sharpen the Saw\n\nVisit The 7 Habits page for details."
//         },
//         {
//             keywords: ["proactive"],
//             answer: "Habit 1, Be Proactive, means you take responsibility for your choices and actions instead of blaming others."
//         },
//         {
//             keywords: ["end in mind"],
//             answer: "Habit 2, Begin with the End in Mind, means you decide where you want to go before you start, so you can make a plan."
//         },
//         {
//             keywords: ["first things first"],
//             answer: "Habit 3, Put First Things First, means you do the most important things before the less important ones."
//         },
//         {
//             keywords: ["win-win", "win win"],
//             answer: "Habit 4, Think Win-Win, means looking for solutions where everyone benefits, not just you."
//         },
//         {
//             keywords: ["understand", "listen"],
//             answer: "Habit 5, Seek First to Understand, Then to Be Understood, means you listen carefully to others before you explain your own ideas."
//         },
//         {
//             keywords: ["synergize", "synergy", "teamwork"],
//             answer: "Habit 6, Synergize, means working together as a team so the result is better than working alone."
//         },
//         {
//             keywords: ["sharpen", "saw", "balance"],
//             answer: "Habit 7, Sharpen the Saw, means taking care of your body, mind, heart, and spirit so you stay strong and balanced."
//         },
//         {
//             keywords: ["team", "members", "meet", "who"],
//             answer: "You can see our team members and what we do on the Meet The Team page."
//         },
//         {
//             keywords: ["art", "gallery", "drawing", "painting", "artwork", "achievement"],
//             answer: "Our Art Gallery page shows student artwork and achievements. Please take a look!"
//         },
//         {
//             keywords: ["feedback", "contact", "email", "suggestion", "complain"],
//             answer: "Click the gold Feedback button at the top of the page. It opens an email to our team coordinator."
//         },
//         {
//             keywords: ["join", "member", "become", "apply"],
//             answer: "To join the team, please speak to your class teacher or use the Feedback button to send us a message."
//         },
//         {
//             keywords: ["school", "habib", "hps"],
//             answer: "Habib Public School's official website is habibschools.edu.pk. This site belongs to the Student Lighthouse Team of the school."
//         },
//         {
//             keywords: ["thank", "thanks", "shukriya"],
//             answer: "You're welcome! Ask me anything else you like."
//         }
//     ];

//     // What the assistant says when it finds no match
//     const FALLBACK =
//         "Sorry, I don't know that one yet. Try asking about the team, the 7 Habits, or the gallery. " +
//         "You can also use the Feedback button to send us your question.";

//     const WELCOME =
//         "Hi! I'm the SLT assistant. Ask me about the Student Lighthouse Team, the 7 Habits, or this website.";

//     // Quick buttons shown at the start
//     const SUGGESTIONS = [
//         "What is SLT?",
//         "Tell Me about Leader in Me program",
//         "Explain the 7 Habits",
//         "Who are the Team Members?",
//         "How can I give feedback?"
//     ];

//     // =========================================
//     // 2. FINDING THE BEST ANSWER
//     // =========================================
//     function findAnswer(question) {
//         const text = question.toLowerCase();
//         let bestAnswer = FALLBACK;
//         let bestScore = 0;

//         FAQ.forEach(function (item) {
//             let score = 0;
//             item.keywords.forEach(function (word) {
//                 if (text.includes(word)) {
//                     // longer keywords are more specific, so they count more
//                     score += word.length;
//                 }
//             });
//             if (score > bestScore) {
//                 bestScore = score;
//                 bestAnswer = item.answer;
//             }
//         });

//         return bestAnswer;
//     }

//     // =========================================
//     // 3. BUILDING THE CHAT BOX (you can ignore this)
//     // =========================================
//     const launcher = document.createElement("button");
//     launcher.className = "slt-chat-launcher";
//     launcher.setAttribute("aria-label", "Open SLT assistant");
//     launcher.innerHTML = '<i class="fa-solid fa-comments"></i>';

//     const panel = document.createElement("section");
//     panel.className = "slt-chat-panel";
//     panel.setAttribute("role", "dialog");
//     panel.setAttribute("aria-label", "SLT assistant chat");
//     panel.innerHTML = `
//         <div class="slt-chat-header">
//             <img src="./transparant logo.png" alt="">
//             <div class="slt-chat-title">
//                 <strong>SLT Assistant</strong>
//                 <small>Habib Public School</small>
//             </div>
//             <button class="slt-chat-close" aria-label="Close chat">
//                 <i class="fa-solid fa-xmark"></i>
//             </button>
//         </div>
//         <div class="slt-chat-messages" aria-live="polite"></div>
//         <div class="slt-chat-suggestions"></div>
//         <form class="slt-chat-form">
//             <input class="slt-chat-input" type="text" maxlength="200"
//                    placeholder="Type your question..." aria-label="Your message" autocomplete="off">
//             <button class="slt-chat-send" type="submit" aria-label="Send message">
//                 <i class="fa-solid fa-paper-plane"></i>
//             </button>
//         </form>`;

//     document.body.appendChild(launcher);
//     document.body.appendChild(panel);

//     const messagesEl = panel.querySelector(".slt-chat-messages");
//     const suggestionsEl = panel.querySelector(".slt-chat-suggestions");
//     const form = panel.querySelector(".slt-chat-form");
//     const input = panel.querySelector(".slt-chat-input");

//     function addMessage(text, type) {
//         const el = document.createElement("div");
//         el.className = "slt-msg " + type;
//         el.textContent = text;
//         messagesEl.appendChild(el);
//         messagesEl.scrollTop = messagesEl.scrollHeight;
//     }

//     function send(text) {
//         text = text.trim();
//         if (!text) return;

//         suggestionsEl.style.display = "none";
//         addMessage(text, "user");
//         input.value = "";

//         // small delay so it feels like the bot is "thinking"
//         setTimeout(function () {
//             addMessage(findAnswer(text), "bot");
//         }, 400);
//     }

//     function togglePanel(open) {
//         panel.classList.toggle("open", open);
//         if (open) input.focus();
//     }

//     addMessage(WELCOME, "bot");

//     SUGGESTIONS.forEach(function (s) {
//         const b = document.createElement("button");
//         b.type = "button";
//         b.textContent = s;
//         b.addEventListener("click", function () { send(s); });
//         suggestionsEl.appendChild(b);
//     });

//     launcher.addEventListener("click", function () {
//         togglePanel(!panel.classList.contains("open"));
//     });
//     panel.querySelector(".slt-chat-close").addEventListener("click", function () {
//         togglePanel(false);
//         launcher.focus();
//     });
//     document.addEventListener("keydown", function (e) {
//         if (e.key === "Escape") togglePanel(false);
//     });
//     form.addEventListener("submit", function (e) {
//         e.preventDefault();
//         send(input.value);
//     });
// })();
/* =================================
   SLT ASSISTANT - SMART VERSION
   Free. No API key. No Cloudflare.
   Works with chatbot.css

   Add to every page, just before </body>:
   <link rel="stylesheet" href="./chatbot.css">
   <script src="./chatbot-smart.js" defer></script>
================================= */

(function () {

    // =========================================
    // 1. SETTINGS (easy to edit)
    // =========================================

    // Paste your Google Form link here (leave "" if you don't have one yet)
    const FEEDBACK_URL = "";

    const WELCOME =
        "Hi! I'm the SLT assistant. Ask me about the Student Lighthouse Team, " +
        "Leader in Me, the 7 Habits, our team members, or this website.";

    const FALLBACK =
        "Sorry, I don't have an answer for that yet. Try one of these topics, " +
        "or use the Feedback button to send us your question.";

    // Buttons shown at the start (these are entry ids from the list below)
    const START_CHIPS = ["slt", "lim", "habits", "team", "feedback"];

    // Buttons shown after an answer when that entry has no "next" list
    const DEFAULT_NEXT = ["slt", "lim", "habits", "team"];

    // =========================================
    // 2. KNOWLEDGE (this is where you "train" it)
    //
    // id       = short unique name
    // title    = text shown on the button
    // keywords = words or phrases a student might type (small letters)
    // answer   = the reply
    // links    = optional page buttons
    // next     = optional ids of buttons to show after this answer
    // more     = optional reply when the student says "tell me more"
    // boost    = optional extra priority (for greetings and safety)
    // =========================================
    const ENTRIES = [

        {
            id: "greet", title: "Say hello", boost: 3,
            keywords: ["hello", "hi", "hey", "salam", "assalam", "assalamualaikum", "assalam o alaikum", "aoa", "good morning", "good afternoon"],
            answer: "Hello! Welcome to the SLT - Student Lighthouse Team website. Ask me about Leader in Me, our team, the 7 Habits, or how to use this site."
        },

        {
            id: "slt", title: "What is SLT?",
            keywords: ["what is slt", "slt kya hai", "slt", "lighthouse", "student lighthouse", "student lighthouse team", "who are you"],
            answer: "The Student Lighthouse Team (SLT) is a group of student leaders at Habib Public School. We believe everyone can be a leader, and we work on student leadership, community service, environmental action, and honesty and integrity.",
            links: [{ label: "About Us", href: "./about.html" }],
            next: ["mission", "team", "join", "lim"]
        },

        {
            id: "lim", title: "What is Leader in Me?",
            keywords: ["leader in me", "leader in me kya hai","importance", "tell me about leader in me", "lim", "leader in me program", "leader in me programme"],
            answer: "Leader in Me is a leadership and personal development program that helps students discover their strengths, build confidence, and develop essential life skills. Based on the 7 Habits of Highly Effective People, it teaches us to take responsibility, set goals, manage time, communicate effectively, work as a team, and make positive decisions.\n\nIt helps us lead ourselves first and then inspire others through our actions.",
            more: "Leader in Me was created by FranklinCovey, and it is built on the 7 Habits. The big idea is that every student has leadership potential, and the habits give us simple tools to grow it.",
            links: [{ label: "The 7 Habits", href: "./7habits.html" }],
            next: ["habits", "slt", "leadertips"]
        },

        {
            id: "team", title: "Who are the team members?",
            keywords: ["team", "slt team", "team members", "who are the team members", "meet our team", "meet the team", "school leadership team", "who is in slt", "who is in the team", "members of slt", "our team"],
            answer: "Meet the team behind the Student Lighthouse Team (SLT) at Habib Public School:\n\n1. Mr. Minhas Tajani: Principal of Habib Public School, providing overall school leadership.\n\n2. Ms. Neha Khan: SLT Coordinator, supporting and guiding the team's activities.\n\n3. Mr. Rohaan Raza: SLT Member and Coordinator of the Leadership Program, helping promote leadership development.\n\n4. Qazi Ali Monis: SLT Leader in Me Web Developer and Multidisciplinary Artist. A young software engineer who used his technical, artistic and creative skills to build this website.\n\nTogether, they help build a culture of leadership, creativity, and excellence at Habib Public School.",
            links: [{ label: "Meet The Team page", href: "./Activities.html" }],
            next: ["principal", "coordinator", "dev", "join"]
        },

        {
            id: "principal", title: "Who is the Principal?",
            keywords: ["principal", "who is the principal","principle", "head of school", "minhas", "tajani", "minhas tajani", "mr minhas tajani"],
            answer: "Mr. Minhas Tajani is the Principal of Habib Public School. He provides overall leadership for the school.",
            next: ["coordinator", "team", "Web-developer","Multidiciplinary Artist"]
        },

        {
            id: "coordinator", title: "Who is the SLT Coordinator?",
            keywords: ["coordinator", "slt coordinator", "who is the coordinator", "ms neha", "neha", "neha khan", "ms neha khan"],
            answer: "Ms. Neha Khan is the SLT Coordinator. She supports and guides the team's activities.",
            next: ["principal", "team"]
        },

        {
            id: "rohaan", title: "Who is Mr. Rohaan Raza?",
            keywords: ["rohaan", "rohaan raza", "mr rohaan", "raza", "leadership program coordinator", "leadership programme coordinator"],
            answer: "Mr. Rohaan Raza is an SLT Member and the Senior Section Coordinator of the Leadership Program. He helps promote leadership development at Habib Public School.",
            next: ["coordinator", "team"]
        },

        {
            id: "dev", title: "Who made this website?",
            keywords: ["who created the website", "created", "who created this website", "who made this website", "who made the website", "who built the website", "website developer", "web developer", "developer", "who created", "who made", "creator", "qazi", "monis", "qazi ali monis", "ali monis", "software engineer", "artist", "who designed"],
            answer: "This website was created by Qazi Ali Monis, a member of the Student Lighthouse Team at Habib Public School. He is a young software engineer and multidisciplinary artist who combined his programming, design and artistic skills to promote the Leader in Me initiative.\n\nTo see his projects, visit: https://github.com/alimonis04-de",
            next: ["team", "gallery", "feedback"]
        },

        {
            id: "mission", title: "What is our mission?",
            keywords: ["mission", "purpose", "goal of slt", "our goal", "why slt", "values", "motto"],
            answer: "Our purpose is student leadership, community service, environmental action, and honesty and integrity. Our motto is \"Everyone Can Be A Leader\".",
            links: [{ label: "About Us", href: "./about.html" }],
            next: ["slt", "habits", "join"]
        },

        {
            id: "habits", title: "What are the 7 Habits?",
            keywords: ["7 habits", "seven habits", "7habits", "habits", "habit", "all habits", "list of habits"],
            answer: "The 7 Habits are:\n1. Be Proactive\n2. Begin with the End in Mind\n3. Put First Things First\n4. Think Win-Win\n5. Seek First to Understand, Then to Be Understood\n6. Synergize\n7. Sharpen the Saw\n\nAsk me about any habit, for example \"What is Habit 3?\"",
            more: "The first three habits are about leading yourself (Private Victory). Habits 4, 5 and 6 are about working with others (Public Victory). Habit 7 is about renewing yourself so you can keep growing.",
            links: [{ label: "The 7 Habits page", href: "./7habits.html" }],
            next: ["h1", "h2", "h3", "leadertips"]
        },
        {
            id: "h1", title: "Habit 1: Be Proactive",
            keywords: ["proactive", "be proactive", "habit 1", "habit one", "first habit", "habit number 1"],
            answer: "Habit 1, Be Proactive, means you take responsibility for your choices and actions instead of blaming others.\n\nExample: Instead of saying \"I failed because the test was hard\", you say \"I will study earlier next time.\"",
            next: ["h2", "habits"]
        },
        {
            id: "h2", title: "Habit 2: Begin with the End in Mind",
            keywords: ["end in mind", "begin with the end in mind", "habit 2", "habit two", "second habit", "habit number 2"],
            answer: "Habit 2, Begin with the End in Mind, means you decide where you want to go before you start, so you can make a plan.\n\nExample: Before a project, imagine the finished result and the grade you want, then plan the steps.",
            next: ["h3", "goals"]
        },
        {
            id: "h3", title: "Habit 3: Put First Things First",
            keywords: ["first things first", "put first things first", "habit 3", "habit three", "third habit", "habit number 3", "priorities", "prioritize"],
            answer: "Habit 3, Put First Things First, means you do the most important things before the less important ones.\n\nExample: Finish your homework before playing games.",
            next: ["h4", "time"]
        },
        {
            id: "h4", title: "Habit 4: Think Win-Win",
            keywords: ["win win", "think win win", "habit 4", "habit four", "fourth habit", "habit number 4"],
            answer: "Habit 4, Think Win-Win, means looking for solutions where everyone benefits, not just you.\n\nExample: Two friends want the same book, so they agree to read it one after the other.",
            next: ["h5", "habits"]
        },
        {
            id: "h5", title: "Habit 5: Seek First to Understand",
            keywords: ["understand", "seek first to understand", "habit 5", "habit five", "fifth habit", "habit number 5", "listen", "listening"],
            answer: "Habit 5, Seek First to Understand, Then to Be Understood, means you listen carefully to others before you explain your own ideas.\n\nExample: When a friend is upset, listen fully before you give advice.",
            next: ["h6", "habits"]
        },
        {
            id: "h6", title: "Habit 6: Synergize",
            keywords: ["synergize", "synergy", "synergise", "habit 6", "habit six", "sixth habit", "habit number 6", "teamwork", "work together"],
            answer: "Habit 6, Synergize, means working together as a team so the result is better than working alone.\n\nExample: In a group project, one person researches, one designs and one presents, and the result is stronger.",
            next: ["h7", "habits"]
        },
        {
            id: "h7", title: "Habit 7: Sharpen the Saw",
            keywords: ["sharpen", "saw", "sharpen the saw", "habit 7", "habit seven", "seventh habit", "last habit", "habit number 7", "balance"],
            answer: "Habit 7, Sharpen the Saw, means taking care of your body, mind, heart and spirit so you stay strong and balanced.\n\nExample: Sleep well, exercise, read, spend time with family, and be kind.",
            next: ["habits", "leadertips"]
        },

        {
            id: "leadertips", title: "How can I become a better leader?",
            keywords: ["how to be a leader", "become a leader", "better leader", "leadership tips", "how can i lead", "good leader", "qualities of a leader", "leadership skills", "be a leader", "leader tips"],
            answer: "Here are simple ways to grow as a leader:\n1. Take responsibility for your actions (Habit 1).\n2. Set clear goals (Habit 2).\n3. Do important things first (Habit 3).\n4. Listen before you speak (Habit 5).\n5. Work well with others (Habits 4 and 6).\n6. Take care of yourself (Habit 7).\n\nLeaders lead by example. Small good actions every day matter most.",
            next: ["confidence", "goals", "time", "habits"]
        },
        {
            id: "confidence", title: "How can I build confidence?",
            keywords: ["confidence", "confident", "shy", "nervous", "public speaking", "stage fear", "stage", "speak in class", "afraid to speak"],
            answer: "Tips to build confidence:\n1. Start small: speak up once in class each day.\n2. Prepare well, because preparation reduces fear.\n3. Practice in front of a mirror or a friend.\n4. Remember that everyone makes mistakes, and mistakes help us learn.\n5. Celebrate every small success.\n\nConfidence grows with practice.",
            next: ["leadertips", "h1"]
        },
        {
            id: "time", title: "How do I manage my time?",
            keywords: ["time management", "manage time", "manage my time", "procrastination", "procrastinate", "study plan", "study tips", "schedule", "planner"],
            answer: "Time management ideas (Habit 3):\n1. Write your tasks every day.\n2. Mark what is important and what is urgent.\n3. Do the important tasks first.\n4. Break big tasks into small steps.\n5. Keep time for rest and family.",
            next: ["h3", "goals"]
        },
        {
            id: "goals", title: "How do I set goals?",
            keywords: ["goal setting", "set goals", "setting goals", "my goals", "how to set goals", "wig", "wildly important goal", "dream", "dreams", "targets"],
            answer: "Goal setting tips (Habit 2):\n1. Decide exactly what you want.\n2. Make it measurable, for example \"read 10 pages daily\".\n3. Set a deadline.\n4. Break it into small steps.\n5. Check your progress every week.",
            next: ["h2", "time", "leadertips"]
        },

        {
            id: "gallery", title: "Where is the Art Gallery?",
            keywords: ["art", "art gallery", "gallery", "drawing", "drawings", "painting", "paintings", "artwork", "artworks", "achievement", "achievements", "creativity"],
            answer: "Our Art Gallery page shows student artwork and achievements.\nThis page gives us the key message that 'Creativity has no limites', Please take a look!" ,
            links: [{ label: "Open Art Gallery", href: "./gallery.html" }],
            next: ["team", "dev", "feedback"]
        },

        {
            id: "site", title: "How do I use this website?",
            keywords: ["how to use", "use this website", "pages", "struggling", "struggling to use this website", "navigate", "menu", "where can i find", "website help", "this website", "sections", "site map"],
            answer: "This website has these pages:\n- Home\n- About Us: our mission\n- The 7 Habits: learn each habit\n- Meet The Team: our members and activities\n- Art Gallery: student artwork and achievements\n\nUse the menu at the top to move between pages. On a phone, tap the three-line button.",
            links: [
                { label: "About Us", href: "./about.html" },
                { label: "7 Habits", href: "./7habits.html" },
                { label: "Meet The Team", href: "./Activities.html" },
                { label: "Art Gallery", href: "./gallery.html" }
            ],
            next: ["slt", "habits", "feedback"]
        },

        {
            id: "feedback", title: "How can I give feedback?",
            keywords: ["feedback", "contact", "contact us", "email", "suggestion", "suggestions", "complain", "complaint", "report a problem", "send message", "question for team"],
            answer: "We would love to hear from you! Click the gold Feedback button at the top of the page to send us your feedback, ideas or questions.",
            links: FEEDBACK_URL ? [{ label: "Open Feedback Form", href: FEEDBACK_URL }] : [],
            next: ["slt", "team"]
        },

        {
            id: "join", title: "How can I join SLT?",
            keywords: ["join", "how to join", "join slt", "become a member", "apply", "membership", "audition", "selection", "how to become"],
            // CHECK: replace with your real joining process
            answer: "To join the Student Lighthouse Team, please speak to your class teacher or the SLT Coordinator, or use the Feedback button to send us a message.",
            next: ["coordinator", "slt", "feedback"]
        },

        {
            id: "school", title: "About Habib Public School",
            keywords: ["school", "habib", "hps", "habib public school", "habib school", "school website"],
            answer: "Habib Public School's official website is habibschools.edu.pk. This website belongs to the Student Lighthouse Team of the school.",
            links: [{ label: "School Website", href: "https://habibschools.edu.pk/" }],
            next: ["slt", "principal", "team"]
        },

        {
            id: "whoami", title: "Are you a robot?",
            keywords: ["are you human", "are you a robot", "are you ai", "are you real", "are you a bot", "robot", "chatbot", "bot", "your name", "who made you"],
            answer: "I'm the SLT assistant, a computer program on this website, not a human. I can answer questions about the team, Leader in Me, and the 7 Habits.",
            next: ["help", "slt"]
        },

        {
            id: "help", title: "What can you do?",
            keywords: ["help", "what can you do", "what can i ask", "topics", "options", "menu of questions", "how do you work"],
            answer: "You can ask me about:\n- The Student Lighthouse Team\n- Leader in Me\n- The 7 Habits (each habit)\n- Our team members\n- Leadership, confidence, time and goals\n- How to use this website and give feedback",
            next: ["slt", "lim", "habits", "team"]
        },

        {
            id: "thanks", title: "Thank you", boost: 3,
            keywords: ["thank", "thanks", "thank you", "shukriya", "jazakallah", "jazak allah", "great", "awesome"],
            answer: "You're welcome! Ask me anything else you like."
        },
        {
            id: "bye", title: "Goodbye", boost: 3,
            keywords: ["bye", "goodbye", "see you", "allah hafiz", "khuda hafiz", "good night"],
            answer: "Goodbye! Remember: Everyone Can Be A Leader. Allah Hafiz!"
        },

        // ---- Safety: kind replies for students who are struggling ----
        {
            id: "wellbeing", title: "I need help", boost: 8,
            keywords: ["bullied", "bullying", "bully", "sad", "depressed", "scared", "unsafe", "lonely", "anxious", "being hit", "someone hurt me", "abuse"],
            answer: "I'm sorry you are going through this. You matter, and you do not have to handle it alone. Please talk to a teacher, the school counselor, or a parent today. They can help you.",
            next: []
        },
        {
            id: "crisis", title: "I need help", boost: 30,
            keywords: ["kill myself", "suicide", "hurt myself", "want to die", "end my life", "self harm"],
            answer: "I'm really sorry you are in so much pain. Please tell a trusted adult right now, such as a parent, a teacher or the school counselor. If you are in immediate danger, call your local emergency number. You are important.",
            next: []
        }
    ];

    // =========================================
    // 3. THE "BRAIN" (you can ignore this part)
    // =========================================

    // Make text simple: small letters, no symbols, single spaces
    function norm(text) {
        return String(text).toLowerCase()
            .replace(/[^a-z0-9\u0600-\u06ff\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    // How different are two words? (counts letter edits, used for spelling mistakes)
    function distance(a, b) {
        const row = [];
        for (let j = 0; j <= b.length; j++) row[j] = j;
        for (let i = 1; i <= a.length; i++) {
            let prev = row[0];
            row[0] = i;
            for (let j = 1; j <= b.length; j++) {
                const temp = row[j];
                row[j] = a[i - 1] === b[j - 1]
                    ? prev
                    : 1 + Math.min(prev, row[j], row[j - 1]);
                prev = temp;
            }
        }
        return row[b.length];
    }

    // Prepare every entry once
    const BY_ID = {};
    ENTRIES.forEach(function (e) {
        e._keys = e.keywords.map(norm).filter(Boolean);
        BY_ID[e.id] = e;
    });

    // Give each entry a score for this question
    function scoreEntry(entry, padded, tokens) {
        let total = 0;

        entry._keys.forEach(function (kw) {
            if (padded.indexOf(" " + kw + " ") !== -1) {
                // whole-word match (so "hi" does NOT match inside "this")
                const words = kw.split(" ").length;
                total += kw.length + (words > 1 ? words * 4 : 0);
            } else if (kw.indexOf(" ") === -1 && kw.length >= 5) {
                // typo match, for example "proactiv" or "synergise"
                const allowed = kw.length >= 10 ? 2 : 1;
                for (let i = 0; i < tokens.length; i++) {
                    const t = tokens[i];
                    if (t.length >= 4 && Math.abs(t.length - kw.length) <= allowed &&
                        distance(t, kw) <= allowed) {
                        total += Math.round(kw.length * 0.6);
                        break;
                    }
                }
            }
        });

        if (total > 0 && entry.boost) total += entry.boost;
        return total;
    }

    function rank(question) {
        const clean = norm(question);
        const padded = " " + clean + " ";
        const tokens = clean.split(" ");
        return ENTRIES
            .map(function (e) { return { entry: e, score: scoreEntry(e, padded, tokens) }; })
            .filter(function (r) { return r.score > 0; })
            .sort(function (a, b) { return b.score - a.score; });
    }

    const MORE_WORDS = ["more", "tell me more", "explain more", "more details", "go on", "continue", "details", "elaborate", "aur batao"];
    let lastEntry = null;

    // =========================================
    // 4. BUILDING THE CHAT BOX
    // =========================================

    // A little extra styling for link buttons
    const style = document.createElement("style");
    style.textContent = `
        .slt-msg a { color: #00387B; font-weight: 600; word-break: break-all; }
        .slt-link-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
        .slt-link-btn { display: inline-block; background: #00387B; color: #fff !important;
            text-decoration: none; border-radius: 16px; padding: 5px 12px; font-size: 13px;
            border: 1px solid #C2A23E; word-break: normal; }
        .slt-link-btn:hover { background: #C2A23E; color: #000 !important; }
        .slt-chat-suggestions { max-height: 96px; overflow-y: auto; }
    `;
    document.head.appendChild(style);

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
    let busy = false;

    // Turn web addresses inside text into clickable links (safely)
    function fillText(el, text) {
        const parts = text.split(/(https?:\/\/[^\s]+)/g);
        parts.forEach(function (part) {
            if (/^https?:\/\//.test(part)) {
                const a = document.createElement("a");
                a.href = part;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.textContent = part;
                el.appendChild(a);
            } else if (part) {
                el.appendChild(document.createTextNode(part));
            }
        });
    }

    function addMessage(text, type, links) {
        const el = document.createElement("div");
        el.className = "slt-msg " + type;

        if (type === "bot") fillText(el, text);
        else el.textContent = text;

        if (links && links.length) {
            const row = document.createElement("div");
            row.className = "slt-link-row";
            links.forEach(function (l) {
                const a = document.createElement("a");
                a.className = "slt-link-btn";
                a.href = l.href;
                a.textContent = l.label;
                if (/^https?:/.test(l.href)) {
                    a.target = "_blank";
                    a.rel = "noopener noreferrer";
                }
                row.appendChild(a);
            });
            el.appendChild(row);
        }

        messagesEl.appendChild(el);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    // Show the small question buttons under the chat
    function setChips(ids) {
        suggestionsEl.innerHTML = "";
        const list = (ids || []).filter(function (id) { return BY_ID[id]; }).slice(0, 4);
        list.forEach(function (id) {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = BY_ID[id].title;
            b.addEventListener("click", function () {
                if (busy) return;
                addMessage(BY_ID[id].title, "user");
                reply(function () { showEntry(BY_ID[id]); });
            });
            suggestionsEl.appendChild(b);
        });
        suggestionsEl.style.display = list.length ? "flex" : "none";
    }

    function showEntry(entry) {
        lastEntry = entry;
        addMessage(entry.answer, "bot", entry.links);
        setChips(entry.next || DEFAULT_NEXT);
    }

    // Show "typing..." for a moment, then run the answer
    function reply(action) {
        busy = true;
        const typing = document.createElement("div");
        typing.className = "slt-typing";
        typing.innerHTML = "<span></span><span></span><span></span>";
        messagesEl.appendChild(typing);
        messagesEl.scrollTop = messagesEl.scrollHeight;

        setTimeout(function () {
            typing.remove();
            action();
            busy = false;
        }, 450);
    }

    function answerQuestion(text) {
        const clean = norm(text);

        // "tell me more" follow-up
        if (MORE_WORDS.indexOf(clean) !== -1) {
            if (lastEntry && lastEntry.more) {
                addMessage(lastEntry.more, "bot", lastEntry.links);
                setChips(lastEntry.next || DEFAULT_NEXT);
            } else {
                addMessage("That's all I have on this topic for now. You can ask me about something else:", "bot");
                setChips(DEFAULT_NEXT);
            }
            return;
        }

        const results = rank(text);

        // Nothing found
        if (!results.length) {
            addMessage(FALLBACK, "bot");
            setChips(START_CHIPS);
            return;
        }

        const best = results[0];

        // Weak match: not sure, so offer choices
        if (best.score < 4 && !best.entry.boost) {
            addMessage("I'm not completely sure what you mean. Did you mean one of these?", "bot");
            setChips(results.slice(0, 3).map(function (r) { return r.entry.id; }));
            return;
        }

        showEntry(best.entry);
    }

    function send(text) {
        text = text.trim();
        if (!text || busy) return;
        addMessage(text, "user");
        input.value = "";
        reply(function () { answerQuestion(text); });
    }

    function togglePanel(open) {
        panel.classList.toggle("open", open);
        if (open) input.focus();
    }

    addMessage(WELCOME, "bot");
    setChips(START_CHIPS);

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