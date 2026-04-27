# IT Specialization Quiz

scores = {
    "Computer Science": 0,
    "Cybersecurity": 0,
    "Software Engineering": 0,
    "AI": 0,
    "Data Analytics": 0
}

questions = [
    {
        "question": "1. كيف تتعامل مع مشكلة صعبة؟",
        "options": {
            "A": ("أحللها منطقياً خطوة خطوة", "Computer Science"),
            "B": ("أحاول اكتشاف نقاط الضعف فيها", "Cybersecurity"),
            "C": ("أبدأ ببناء حل عملي مباشرة", "Software Engineering"),
            "D": ("أفكر كيف يمكن للآلة حلها", "AI"),
            "E": ("أبحث عن بيانات تساعدني في الفهم", "Data Analytics")
        }
    },
    {
        "question": "2. أي نوع من المهام تفضّل؟",
        "options": {
            "A": ("حل مسائل معقدة", "Computer Science"),
            "B": ("حماية الأنظمة من الاختراق", "Cybersecurity"),
            "C": ("تطوير تطبيقات أو مواقع", "Software Engineering"),
            "D": ("تدريب نماذج ذكية", "AI"),
            "E": ("تحليل أرقام ونتائج", "Data Analytics")
        }
    },
    {
        "question": "3. لو اشتغلت على مشروع، إيش أكثر شيء يشدك؟",
        "options": {
            "A": ("الخوارزميات وطريقة التفكير", "Computer Science"),
            "B": ("تأمين النظام", "Cybersecurity"),
            "C": ("بناء المنتج", "Software Engineering"),
            "D": ("جعل النظام ذكي", "AI"),
            "E": ("استخراج معلومات من البيانات", "Data Analytics")
        }
    },
    {
        "question": "4. أي جملة تعبر عنك أكثر؟",
        "options": {
            "A": ("أحب التفكير العميق", "Computer Science"),
            "B": ("أحب التحدي وكشف الثغرات", "Cybersecurity"),
            "C": ("أحب أرى نتائج عملي بشكل واضح", "Software Engineering"),
            "D": ("أحب فكرة الذكاء الاصطناعي", "AI"),
            "E": ("أحب الأرقام والتحليل", "Data Analytics")
        }
    },
    {
        "question": "5. لو عندك وقت فراغ، ماذا تختار؟",
        "options": {
            "A": ("حل ألغاز منطقية", "Computer Science"),
            "B": ("تجربة أدوات حماية واختبار أمان", "Cybersecurity"),
            "C": ("تصميم تطبيق بسيط", "Software Engineering"),
            "D": ("تجربة نموذج ذكاء اصطناعي", "AI"),
            "E": ("تحليل بيانات أو إحصائيات", "Data Analytics")
        }
    },
    {
        "question": "6. كيف تحب تتعلم؟",
        "options": {
            "A": ("نظري ومنهجي", "Computer Science"),
            "B": ("تجارب عملية واختبار", "Cybersecurity"),
            "C": ("بناء مشاريع", "Software Engineering"),
            "D": ("تجارب على أنظمة ذكية", "AI"),
            "E": ("قراءة وتحليل نتائج", "Data Analytics")
        }
    },
    {
        "question": "7. أي بيئة عمل تناسبك؟",
        "options": {
            "A": ("التفكير الفردي العميق", "Computer Science"),
            "B": ("بيئة مليئة بالتحديات الأمنية", "Cybersecurity"),
            "C": ("فريق تطوير", "Software Engineering"),
            "D": ("بيئة ابتكار وتكنولوجيا متقدمة", "AI"),
            "E": ("بيئة تعتمد على البيانات", "Data Analytics")
        }
    },
    {
        "question": "8. ما الذي يثير فضولك أكثر؟",
        "options": {
            "A": ("كيف تعمل الأشياء من الداخل", "Computer Science"),
            "B": ("كيف يتم حماية الأنظمة من الهجمات", "Cybersecurity"),
            "C": ("كيف يتم بناء البرامج", "Software Engineering"),
            "D": ("كيف تفكر الآلات", "AI"),
            "E": ("كيف نفسر البيانات", "Data Analytics")
        }
    },
    {
        "question": "9. لو واجهت خطأ في النظام، ماذا تفعل؟",
        "options": {
            "A": ("أبحث عن السبب المنطقي", "Computer Science"),
            "B": ("أتحقق إذا كان له علاقة بالأمان", "Cybersecurity"),
            "C": ("أصلحه وأطوره", "Software Engineering"),
            "D": ("أرى كيف يمكن للنظام أن يتعلم منه", "AI"),
            "E": ("أحلل البيانات المرتبطة به", "Data Analytics")
        }
    },
    {
        "question": "10. أي دور تحب أن يكون لك؟",
        "options": {
            "A": ("مفكر ومحلل", "Computer Science"),
            "B": ("حامي النظام", "Cybersecurity"),
            "C": ("مطوّر", "Software Engineering"),
            "D": ("مبتكر في الذكاء الاصطناعي", "AI"),
            "E": ("محلل بيانات", "Data Analytics")
        }
    }
]

print("مرحباً بك في اختبار اختيار تخصص IT المناسب لك!")
print("اختر حرف واحد فقط من الخيارات: A, B, C, D, E\n")

for q in questions:
    print(q["question"])

    for letter, option in q["options"].items():
        print(letter + ") " + option[0])

    answer = input("اختيارك: ").upper()

    while answer not in ["A", "B", "C", "D", "E"]:
        print("اختيار غير صحيح. حاول مرة أخرى.")
        answer = input("اختيارك: ").upper()

    field = q["options"][answer][1]
    scores[field] += 1

    print()

result = max(scores, key=scores.get)

print("================================")
print("النتيجة النهائية:")
print("أنسب تخصص لك هو:", result)
print("================================")

print("\nالنقاط:")
for field, score in scores.items():
    print(field + ":", score)