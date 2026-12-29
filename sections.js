// Структура звіту: розділи курсу та сторінки уроків.
// Щоб додати урок, допишіть рядок у потрібний розділ і створіть HTML-файл.
const sections = [
    {
        "nav": "Загальне",
        "title": "Загальна інформація",
        "lessons": {
            "Тема. Мета. Посилання": "./general/links.html",
            "Висновки": "./general/concl.html"
        }
    },
    {
        "nav": "Розділ 1",
        "title": "Getting Started",
        "lessons": {
            "Урок 2": "./section_01/lesson_002.html",
            "Урок 5": "./section_01/lesson_005.html",
            "Урок 6": "./section_01/lesson_006.html",
            "Урок 13": "./section_01/lesson_013.html"
        }
    },
    {
        "nav": "Розділ 2",
        "title": "Docker Images & Containers",
        "lessons": {
            "Урок 19": "./section_02/lesson_019.html",
            "Урок 20-21": "./section_02/lesson_021.html",
            "Урок 22": "./section_02/lesson_022.html",
            "Урок 30": "./section_02/lesson_030.html",
            "Урок 31": "./section_02/lesson_031.html",
            "Урок 32": "./section_02/lesson_032.html",
            "Урок 33": "./section_02/lesson_033.html",
            "Урок 33-36": "./section_02/lesson_034.html",
            "Урок 36 - Assignment": "./section_02/lesson_036.html",
            "Урок 38-39": "./section_02/lesson_038.html"
        }
    },
    {
        "nav": "Розділ 3",
        "title": "Managing Data & Working with Volumes",
        "lessons": {
            "Урок 42-46": "./section_03/lesson_042.html",
            "Урок 47-51": "./section_03/lesson_047.html",
            "Урок 52-55": "./section_03/lesson_052.html",
            "Урок 56-57": "./section_03/lesson_056.html",
            "Урок 58-65": "./section_03/lesson_058.html"
        }
    },
    {
        "nav": "Розділ 4",
        "title": "Networking: (Cross-)Container Communication",
        "lessons": {
            "Урок 66-72": "./section_04/lesson_066.html",
            "Урок 73-78": "./section_04/lesson_073.html"
        }
    },
    {
        "nav": "Розділ 5",
        "title": "Building Multi-Container Applications",
        "lessons": {
            "Урок 79-83": "./section_05/lesson_079.html",
            "Урок 84-85": "./section_05/lesson_084.html",
            "Урок 86-90": "./section_05/lesson_086.html"
        }
    },
    {
        "nav": "Розділ 6",
        "title": "Docker Compose",
        "lessons": {
            "Урок 91-96": "./section_06/lesson_091.html",
            "Урок 97-101": "./section_06/lesson_097.html"
        }
    },
    {
        "nav": "Розділ 7",
        "title": "Utility Containers",
        "lessons": {
            "Урок 102-104": "./section_07/lesson_102.html",
            "Урок 105-110": "./section_07/lesson_105.html"
        }
    },
    {
        "nav": "Розділ 8",
        "title": "Laravel & PHP Dockerized Project",
        "lessons": {
            "Урок 111-115": "./section_08/lesson_111.html",
            "Урок 116-123": "./section_08/lesson_116.html"
        }
    },
    {
        "nav": "Розділ 9",
        "title": "Deploying Docker Containers",
        "lessons": {
            "Урок 124-162": "./section_09/lesson_124.html"
        }
    },
    {
        "nav": "Розділ 10",
        "title": "Docker & Containers - A Summary",
        "lessons": {
            "Урок 163-170": "./section_10/lesson_163.html"
        }
    },
    {
        "nav": "Розділ 11",
        "title": "Getting Started with Kubernetes",
        "lessons": {
            "Урок 171-180": "./section_11/lesson_171.html"
        }
    },
    {
        "nav": "Розділ 12",
        "title": "Kubernetes in Action",
        "lessons": {
            "Урок 181-189": "./section_12/lesson_181.html",
            "Урок 190-193": "./section_12/lesson_190.html",
            "Урок 194-207": "./section_12/lesson_194.html"
        }
    },
    {
        "nav": "Розділ 13",
        "title": "Managing Data & Volumes with Kubernetes",
        "lessons": {
            "Урок 208-213": "./section_13/lesson_208.html",
            "Урок 214-222": "./section_13/lesson_214.html",
            "Урок 223-225": "./section_13/lesson_223.html"
        }
    },
    {
        "nav": "Розділ 14",
        "title": "Kubernetes Networking",
        "lessons": {
            "Урок 226-231": "./section_14/lesson_226.html",
            "Урок 232-242": "./section_14/lesson_232.html"
        }
    },
    {
        "nav": "Розділ 15",
        "title": "Kubernetes - Deployment",
        "lessons": {
            "Урок 243-258": "./section_15/lesson_243.html"
        }
    }
];
