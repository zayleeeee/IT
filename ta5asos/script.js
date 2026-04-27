const questions = [
    {
        question: "كيف تتعامل مع مشكلة صعبة؟",
        answers: [
            { text: "أحللها منطقياً خطوة خطوة", field: "Computer Science" },
            { text: "أحاول اكتشاف نقاط الضعف فيها", field: "Cybersecurity" },
            { text: "أبدأ ببناء حل عملي مباشرة", field: "Software Engineering" },
            { text: "أفكر كيف يمكن للآلة حلها", field: "AI" },
            { text: "أبحث عن بيانات تساعدني في الفهم", field: "Data Analytics" }
        ]
    },
    {
        question: "أي نوع من المهام تفضّل؟",
        answers: [
            { text: "حل مسائل معقدة", field: "Computer Science" },
            { text: "حماية الأنظمة من الاختراق", field: "Cybersecurity" },
            { text: "تطوير تطبيقات أو مواقع", field: "Software Engineering" },
            { text: "تدريب نماذج ذكية", field: "AI" },
            { text: "تحليل أرقام ونتائج", field: "Data Analytics" }
        ]
    },
    {
        question: "لو اشتغلت على مشروع، إيش أكثر شيء يشدك؟",
        answers: [
            { text: "الخوارزميات وطريقة التفكير", field: "Computer Science" },
            { text: "تأمين النظام", field: "Cybersecurity" },
            { text: "بناء المنتج", field: "Software Engineering" },
            { text: "جعل النظام ذكي", field: "AI" },
            { text: "استخراج معلومات من البيانات", field: "Data Analytics" }
        ]
    },
    {
        question: "أي جملة تعبر عنك أكثر؟",
        answers: [
            { text: "أحب التفكير العميق", field: "Computer Science" },
            { text: "أحب التحدي وكشف الثغرات", field: "Cybersecurity" },
            { text: "أحب أرى نتائج عملي بشكل واضح", field: "Software Engineering" },
            { text: "أحب فكرة الذكاء الاصطناعي", field: "AI" },
            { text: "أحب الأرقام والتحليل", field: "Data Analytics" }
        ]
    },
    {
        question: "لو عندك وقت فراغ، ماذا تختار؟",
        answers: [
            { text: "حل ألغاز منطقية", field: "Computer Science" },
            { text: "تجربة أدوات حماية واختبار أمان", field: "Cybersecurity" },
            { text: "تصميم تطبيق بسيط", field: "Software Engineering" },
            { text: "تجربة نموذج ذكاء اصطناعي", field: "AI" },
            { text: "تحليل بيانات أو إحصائيات", field: "Data Analytics" }
        ]
    },
    {
        question: "كيف تحب تتعلم؟",
        answers: [
            { text: "نظري ومنهجي", field: "Computer Science" },
            { text: "تجارب عملية واختبار", field: "Cybersecurity" },
            { text: "بناء مشاريع", field: "Software Engineering" },
            { text: "تجارب على أنظمة ذكية", field: "AI" },
            { text: "قراءة وتحليل نتائج", field: "Data Analytics" }
        ]
    },
    {
        question: "أي بيئة عمل تناسبك؟",
        answers: [
            { text: "التفكير الفردي العميق", field: "Computer Science" },
            { text: "بيئة مليئة بالتحديات الأمنية", field: "Cybersecurity" },
            { text: "فريق تطوير", field: "Software Engineering" },
            { text: "بيئة ابتكار وتكنولوجيا متقدمة", field: "AI" },
            { text: "بيئة تعتمد على البيانات", field: "Data Analytics" }
        ]
    },
    {
        question: "ما الذي يثير فضولك أكثر؟",
        answers: [
            { text: "كيف تعمل الأشياء من الداخل", field: "Computer Science" },
            { text: "كيف يتم حماية الأنظمة من الهجمات", field: "Cybersecurity" },
            { text: "كيف يتم بناء البرامج", field: "Software Engineering" },
            { text: "كيف تفكر الآلات", field: "AI" },
            { text: "كيف نفسر البيانات", field: "Data Analytics" }
        ]
    },
    {
        question: "لو واجهت خطأ في النظام، ماذا تفعل؟",
        answers: [
            { text: "أبحث عن السبب المنطقي", field: "Computer Science" },
            { text: "أتحقق إذا كان له علاقة بالأمان", field: "Cybersecurity" },
            { text: "أصلحه وأطوره", field: "Software Engineering" },
            { text: "أرى كيف يمكن للنظام أن يتعلم منه", field: "AI" },
            { text: "أحلل البيانات المرتبطة به", field: "Data Analytics" }
        ]
    },
    {
        question: "أي دور تحب أن يكون لك؟",
        answers: [
            { text: "مفكر ومحلل", field: "Computer Science" },
            { text: "حامي النظام", field: "Cybersecurity" },
            { text: "مطوّر", field: "Software Engineering" },
            { text: "مبتكر في الذكاء الاصطناعي", field: "AI" },
            { text: "محلل بيانات", field: "Data Analytics" }
        ]
    }
];

const descriptions = {
    "Computer Science": {
        title: "علوم الحاسوب",
        text: "هذا التخصص يناسبك لأنك واضح إنك تحب التفكير المنطقي، تحليل المشاكل خطوة بخطوة، وفهم كيف تعمل الأشياء من الداخل. علوم الحاسوب هو الأساس القوي لعالم التقنية، لأنه يركز على الخوارزميات، البرمجة، وطريقة بناء الأنظمة من جذورها. لو دخلت هذا المجال، فأنت لا تتعامل مع التكنولوجيا من الخارج فقط، بل تفهم عقلها الحقيقي وتتعلم كيف تصنع حلول ذكية من الصفر."
    },
    "Cybersecurity": {
        title: "الأمن السيبراني",
        text: "هذا التخصص يناسبك لأنك تميل للتحدي، الحماية، واكتشاف نقاط الضعف قبل أن يستغلها الآخرون. الأمن السيبراني هو مجال حماية الأنظمة، الشبكات، والبيانات من الهجمات الرقمية. الجميل فيه أنه ليس مجالاً مملاً أبداً، كل يوم يوجد تحدي جديد، وكل مشكلة تحتاج شخصاً سريع الملاحظة وذكي التفكير. أنت هنا كأنك حارس العالم الرقمي."
    },
    "Software Engineering": {
        title: "هندسة البرمجيات",
        text: "هذا التخصص يناسبك لأنك شخص عملي وتحب تحويل الأفكار إلى شيء حقيقي يقدر الناس يستخدموه. هندسة البرمجيات تهتم ببناء التطبيقات، المواقع، والأنظمة بطريقة منظمة واحترافية. هذا المجال ممتع جداً لأنك ترى نتيجة تعبك أمامك، فكرة تبدأ كسطر بسيط ثم تتحول إلى منتج كامل يخدم الناس ويحل مشاكل حقيقية."
    },
    "AI": {
        title: "الذكاء الاصطناعي",
        text: "هذا التخصص يناسبك لأنك تحب الأفكار المستقبلية والأنظمة الذكية التي تتعلم وتتطور. الذكاء الاصطناعي يركز على جعل الآلات قادرة على التعلم، التوقع، واتخاذ قرارات ذكية. هذا المجال من أكثر المجالات حماساً في عالم التقنية، لأنه يجمع بين البرمجة، التفكير، والإبداع. ممكن جداً تكون أنت الشخص الذي يصنع فكرة تغير طريقة استخدامنا للتكنولوجيا."
    },
    "Data Analytics": {
        title: "تحليل البيانات",
        text: "هذا التخصص يناسبك لأنك تحب فهم الأرقام، ملاحظة الأنماط، واستخراج المعنى من المعلومات. تحليل البيانات يعني تحويل البيانات الكثيرة إلى قرارات واضحة ومفيدة. هذا المجال قوي جداً لأن كل شركة ومؤسسة تحتاج شخصاً يفهم البيانات ويحوّلها إلى قصة مفهومة تساعدهم يقرروا بشكل أفضل. أنت هنا الشخص الذي يرى المعنى المخفي خلف الأرقام."
    }
};

let currentQuestion = 0;

let scores = {
    "Computer Science": 0,
    "Cybersecurity": 0,
    "Software Engineering": 0,
    "AI": 0,
    "Data Analytics": 0
};

const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answersBox");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const resultTitle = document.getElementById("resultTitle");
const resultDescription = document.getElementById("resultDescription");
const questionNumber = document.getElementById("questionNumber");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

function showQuestion() {
    answersBox.innerHTML = "";

    let q = questions[currentQuestion];
    questionText.textContent = q.question;

    questionNumber.textContent = `السؤال ${currentQuestion + 1} من ${questions.length}`;

    let percent = Math.round(((currentQuestion + 1) / questions.length) * 100);
    progressPercent.textContent = percent + "%";
    progressFill.style.width = percent + "%";

    const letters = ["A", "B", "C", "D", "E"];

    q.answers.forEach((answer, index) => {
        let button = document.createElement("button");
        button.className = "answer-btn";

        button.innerHTML = `
            <span class="answer-letter">${letters[index]}</span>
            ${answer.text}
        `;

        button.onclick = function () {
            chooseAnswer(answer.field);
        };

        answersBox.appendChild(button);
    });
}

function chooseAnswer(field) {
    scores[field]++;
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    let result = Object.keys(scores).reduce((a, b) => {
        return scores[a] > scores[b] ? a : b;
    });

    resultTitle.textContent = descriptions[result].title;
    resultDescription.textContent = descriptions[result].text;
}

function restartQuiz() {
    currentQuestion = 0;

    scores = {
        "Computer Science": 0,
        "Cybersecurity": 0,
        "Software Engineering": 0,
        "AI": 0,
        "Data Analytics": 0
    };

    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");

    showQuestion();
}

showQuestion();