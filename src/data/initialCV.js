//for the strucure of an empty CV

export function createInitialCV() {
    return {
        personal: {
            name: "",
            email: "",
            phone: "",
            location: "",
            linkedin: "",
            github: "",
        },

        education: [
            { id: 1, school: "", degree: "", field: "", from: "", to: "" }
        ],

        experience: [
            {
                id: 1,
                company: "",
                position: "",
                from: "",
                to: "",
                description: "",
            }
        ],

        skills: [],



    };
}