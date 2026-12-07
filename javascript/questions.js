
const questionBank = [
    // QUESTIONS 1–20

    {
        id: 1,
        type: "multiple",
        question: "What is the capital city of France?",
        options: ["London", "Paris", "Rome", "Madrid"],
        answer: "Paris",
        explanation: "Paris is the capital city of France."
    },
    {
        id: 2,
        type: "truefalse",
        question: "The Earth revolves around the Sun.",
        answer: "true",
        explanation: "The Earth orbits the Sun approximately once every 365.25 days."
    },
    {
        id: 3,
        type: "fill",
        question: "How many legs does a spider have?",
        answer: "8",
        explanation: "Spiders are arachnids and have eight legs."
    },
    {
        id: 4,
        type: "multiple",
        question: "Which planet is famous for its rings?",
        options: ["Mars", "Venus", "Saturn", "Mercury"],
        answer: "Saturn",
        explanation: "Saturn is famous for its large and beautiful ring system."
    },
    {
        id: 5,
        type: "truefalse",
        question: "Water boils at 100 degrees Celsius at standard atmospheric pressure.",
        answer: "true",
        explanation: "At standard atmospheric pressure, water boils at 100 degrees Celsius."
    },
    {
        id: 6,
        type: "fill",
        question: "What is the largest animal on Earth?",
        answer: "Blue whale",
        explanation: "The blue whale is the largest known animal on Earth."
    },
    {
        id: 7,
        type: "multiple",
        question: "How many colours are traditionally named in a rainbow?",
        options: ["Five", "Six", "Seven", "Eight"],
        answer: "Seven",
        explanation: "The traditional list includes red, orange, yellow, green, blue, indigo and violet."
    },
    {
        id: 8,
        type: "truefalse",
        question: "Bats are blind.",
        answer: "false",
        explanation: "Bats can see, although many also use echolocation to navigate."
    },
    {
        id: 9,
        type: "fill",
        question: "Which metal is liquid at room temperature?",
        answer: "Mercury",
        explanation: "Mercury is a metal that is liquid at typical room temperature."
    },
    {
        id: 10,
        type: "multiple",
        question: "Which sport is played at Wimbledon?",
        options: ["Cricket", "Tennis", "Football", "Golf"],
        answer: "Tennis",
        explanation: "Wimbledon is a famous annual tennis tournament in London."
    },
    {
        id: 11,
        type: "truefalse",
        question: "The human heart has four chambers.",
        answer: "true",
        explanation: "The human heart has two atria and two ventricles."
    },
    {
        id: 12,
        type: "multiple",
        question: "Which is the longest river in the world traditionally recognised in many references?",
        options: ["Amazon", "Nile", "Thames", "Danube"],
        answer: "Nile",
        explanation: "The Nile is traditionally listed as the world's longest river, although some measurements favour the Amazon."
    },
    {
        id: 13,
        type: "fill",
        question: "What is the name of the imaginary line around the middle of Earth?",
        answer: "Equator",
        explanation: "The Equator divides Earth into the Northern and Southern Hemispheres."
    },
    {
        id: 14,
        type: "truefalse",
        question: "Sharks are mammals.",
        answer: "false",
        explanation: "Sharks are fish, not mammals."
    },
    {
        id: 15,
        type: "multiple",
        question: "Which country is famous for the city of Kyoto?",
        options: ["China", "Japan", "Thailand", "South Korea"],
        answer: "Japan",
        explanation: "Kyoto is a historic city in Japan."
    },
    {
        id: 16,
        type: "fill",
        question: "How many minutes are there in one hour?",
        answer: "60",
        explanation: "One hour contains 60 minutes."
    },
    {
        id: 17,
        type: "truefalse",
        question: "Plants need sunlight to carry out photosynthesis.",
        answer: "true",
        explanation: "Plants use light energy during photosynthesis to make sugars."
    },
    {
        id: 18,
        type: "multiple",
        question: "Which is the largest continent?",
        options: ["Africa", "Europe", "Asia", "Australia"],
        answer: "Asia",
        explanation: "Asia is the largest continent by both area and population."
    },
    {
        id: 19,
        type: "fill",
        question: "What is the name of the shape with three sides?",
        answer: "Triangle",
        explanation: "A triangle is a polygon with three sides."
    },
    {
        id: 20,
        type: "truefalse",
        question: "The Moon produces its own light.",
        answer: "false",
        explanation: "The Moon reflects light from the Sun."
    },

    // QUESTIONS 21–30

    {
        id: 21,
        type: "multiple",
        question: "Which country is home to the Great Pyramid of Giza?",
        options: ["Mexico", "Egypt", "Greece", "India"],
        answer: "Egypt",
        explanation: "The Great Pyramid of Giza is located in Egypt."
    },
    {
        id: 22,
        type: "truefalse",
        question: "Lightning is hotter than the surface of the Sun.",
        answer: "true",
        explanation: "A lightning bolt can heat the surrounding air to temperatures hotter than the Sun's surface."
    },
    {
        id: 23,
        type: "fill",
        question: "What is the largest hot desert in the world?",
        answer: "Sahara",
        explanation: "The Sahara is the world's largest hot desert."
    },
    {
        id: 24,
        type: "multiple",
        question: "Which organ pumps blood around the human body?",
        options: ["Lungs", "Brain", "Heart", "Liver"],
        answer: "Heart",
        explanation: "The heart pumps blood around the body through the circulatory system."
    },
    {
        id: 25,
        type: "truefalse",
        question: "The Great Wall of China is visible from the Moon with the naked eye.",
        answer: "false",
        explanation: "The Great Wall is not generally visible from the Moon with the naked eye."
    },
    {
        id: 26,
        type: "fill",
        question: "What is the freezing point of water in degrees Celsius?",
        answer: "0",
        explanation: "Pure water freezes at 0 degrees Celsius under standard atmospheric pressure."
    },
    {
        id: 27,
        type: "multiple",
        question: "Who wrote Romeo and Juliet?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        answer: "William Shakespeare",
        explanation: "Romeo and Juliet is a tragedy written by William Shakespeare."
    },
    {
        id: 28,
        type: "truefalse",
        question: "A year on Earth takes approximately 365 days.",
        answer: "true",
        explanation: "Earth takes approximately 365.25 days to orbit the Sun."
    },
    {
        id: 29,
        type: "multiple",
        question: "Which is the fastest land animal?",
        options: ["Lion", "Horse", "Cheetah", "Leopard"],
        answer: "Cheetah",
        explanation: "The cheetah is the fastest land animal."
    },
    {
        id: 30,
        type: "fill",
        question: "What is the name of the galaxy that contains our solar system?",
        answer: "Milky Way",
        explanation: "Our solar system is located in the Milky Way galaxy."
    },

    // QUESTIONS 31–60

    {
        id: 31,
        type: "multiple",
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Mercury"],
        answer: "Mars",
        explanation: "Mars is called the Red Planet because iron minerals in its soil give it a reddish appearance."
    },
    {
        id: 32,
        type: "truefalse",
        question: "Dolphins are mammals.",
        answer: "true",
        explanation: "Dolphins are mammals because they breathe air, give birth to live young and feed them milk."
    },
    {
        id: 33,
        type: "fill",
        question: "How many sides does a hexagon have?",
        answer: "6",
        explanation: "A hexagon is a six-sided polygon."
    },
    {
        id: 34,
        type: "multiple",
        question: "Which instrument is used to measure temperature?",
        options: ["Barometer", "Thermometer", "Compass", "Ruler"],
        answer: "Thermometer",
        explanation: "A thermometer measures temperature."
    },
    {
        id: 35,
        type: "truefalse",
        question: "The Pacific Ocean is the largest ocean on Earth.",
        answer: "true",
        explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
    },
    {
        id: 36,
        type: "fill",
        question: "What is the chemical symbol for gold?",
        answer: "Au",
        explanation: "Gold has the chemical symbol Au, from the Latin word aurum."
    },
    {
        id: 37,
        type: "multiple",
        question: "Which country is famous for inventing pizza as we know it today?",
        options: ["France", "Italy", "Spain", "Germany"],
        answer: "Italy",
        explanation: "Modern pizza developed in Naples, Italy."
    },
    {
        id: 38,
        type: "truefalse",
        question: "An octopus has three hearts.",
        answer: "true",
        explanation: "An octopus has three hearts: two pump blood to the gills and one pumps it around the body."
    },
    {
        id: 39,
        type: "fill",
        question: "What is the largest planet in our solar system?",
        answer: "Jupiter",
        explanation: "Jupiter is the largest planet in our solar system."
    },
    {
        id: 40,
        type: "multiple",
        question: "Which language is primarily spoken in Brazil?",
        options: ["Spanish", "Portuguese", "French", "Italian"],
        answer: "Portuguese",
        explanation: "Portuguese is the official and most widely spoken language in Brazil."
    },
    {
        id: 41,
        type: "truefalse",
        question: "The human body has 206 bones in a typical adult.",
        answer: "true",
        explanation: "A typical adult human skeleton contains 206 bones."
    },
    {
        id: 42,
        type: "fill",
        question: "What is the capital city of Japan?",
        answer: "Tokyo",
        explanation: "Tokyo is the capital of Japan."
    },
    {
        id: 43,
        type: "multiple",
        question: "Which gas do plants absorb from the atmosphere during photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: "Carbon dioxide",
        explanation: "Plants absorb carbon dioxide and use it during photosynthesis."
    },
    {
        id: 44,
        type: "truefalse",
        question: "The Sun is a star.",
        answer: "true",
        explanation: "The Sun is the star at the centre of our solar system."
    },
    {
        id: 45,
        type: "fill",
        question: "How many continents are there on Earth?",
        answer: "7",
        explanation: "The commonly taught model recognises seven continents."
    },
    {
        id: 46,
        type: "multiple",
        question: "Which animal is the largest mammal in the world?",
        options: ["African elephant", "Blue whale", "Giraffe", "Hippopotamus"],
        answer: "Blue whale",
        explanation: "The blue whale is the largest mammal and the largest known animal."
    },
    {
        id: 47,
        type: "truefalse",
        question: "Sound travels faster through water than through air.",
        answer: "true",
        explanation: "Sound generally travels faster through water because its particles are closer together."
    },
    {
        id: 48,
        type: "fill",
        question: "What is the name of the force that pulls objects towards Earth?",
        answer: "Gravity",
        explanation: "Gravity is the force that attracts objects with mass towards one another."
    },
    {
        id: 49,
        type: "multiple",
        question: "Which is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        answer: "2",
        explanation: "Two is the smallest prime number and the only even prime number."
    },
    {
        id: 50,
        type: "truefalse",
        question: "Penguins are naturally found in the Arctic.",
        answer: "false",
        explanation: "Wild penguins are native to the Southern Hemisphere, not the Arctic."
    },
    {
        id: 51,
        type: "fill",
        question: "What is the process by which a liquid changes into a gas called?",
        answer: "Evaporation",
        explanation: "Evaporation is the process in which a liquid changes into a gas at its surface."
    },
    {
        id: 52,
        type: "multiple",
        question: "Which country is home to the ancient city of Petra?",
        options: ["Egypt", "Jordan", "Turkey", "Morocco"],
        answer: "Jordan",
        explanation: "Petra is an ancient archaeological city in Jordan."
    },
    {
        id: 53,
        type: "truefalse",
        question: "Venus is the closest planet to the Sun.",
        answer: "false",
        explanation: "Mercury is the closest planet to the Sun."
    },
    {
        id: 54,
        type: "fill",
        question: "What is the main gas found in Earth's atmosphere?",
        answer: "Nitrogen",
        explanation: "Nitrogen makes up approximately 78 percent of Earth's atmosphere."
    },
    {
        id: 55,
        type: "multiple",
        question: "Which artist painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
        answer: "Leonardo da Vinci",
        explanation: "Leonardo da Vinci painted the Mona Lisa during the Renaissance."
    },
    {
        id: 56,
        type: "truefalse",
        question: "A leap year usually has 366 days.",
        answer: "true",
        explanation: "A leap year includes an extra day in February, making 366 days."
    },
    {
        id: 57,
        type: "fill",
        question: "What is the hardest naturally occurring mineral?",
        answer: "Diamond",
        explanation: "Diamond is the hardest naturally occurring mineral on the Mohs hardness scale."
    },
    {
        id: 58,
        type: "multiple",
        question: "Which blood cells help the body fight infections?",
        options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
        answer: "White blood cells",
        explanation: "White blood cells are part of the immune system and help defend the body against infections."
    },
    {
        id: 59,
        type: "truefalse",
        question: "The Eiffel Tower is located in Paris.",
        answer: "true",
        explanation: "The Eiffel Tower is a famous landmark in Paris, France."
    },
    {
        id: 60,
        type: "fill",
        question: "What is the name of the star at the centre of our solar system?",
        answer: "Sun",
        explanation: "The Sun is the star at the centre of our solar system."
    }
];
