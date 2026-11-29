export function createExampleCV() {
    return {
        personal: {
            name: "Almaz Denku",
            email: "almaz.denuk@gmail.com",
            phone: "0912345678",
            location: "Addis Ababa, Ethiopia",
            linkedin: "https://linkedin.com/in/almazdenku",
            github: "https://github.com/alexmorgan",
        },

        education: [
            {
                id: 1,
                school: "Addis Ababa Univeristy",
                degree: "Bachelor's Degree",
                field: "Software Engineering",
                from: "2022",
                to: "2026"
            },
        ],

        experience: [
            {
                id: 2,
                company: "Tech Solutions Inc.",
                position: "Junior Developer",
                from: "2025",
                to: "Present",
                description: "Developed web applications using JavaScript and React.",
            },
        ],

       skills: [
            "JavaScript",
            "React",
            "HTML",
            "CSS",
            "Git",
        ], 
    };
}