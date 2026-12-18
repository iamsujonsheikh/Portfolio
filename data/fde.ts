// "What is Forward Deployed Engineering?" content: the definition and the
// traditional-vs-FDE contrast.

export const fdeDefinition = {
    lead: "A Forward Deployed Engineer works directly with customers and stakeholders to understand real-world problems, then designs, builds, integrates and deploys the software that solves them, inside the customer's actual production environment.",
    detail: "The role was pioneered at Palantir and is now one of the most sought-after engineering roles at AI companies and fast-moving startups. It combines the depth of a software engineer with the customer focus of a solutions architect.",
    /** How an FDE differs from a traditional product engineer. */
    contrast: [
        { traditional: "Builds from a written spec", fde: "Discovers the spec with the customer" },
        { traditional: "Works on one layer of the stack", fde: "Owns the solution end to end" },
        { traditional: "Ships to a staging environment", fde: "Deploys into the customer's real systems" },
        { traditional: "Hands over at release", fde: "Stays through adoption and iteration" },
    ],
};
