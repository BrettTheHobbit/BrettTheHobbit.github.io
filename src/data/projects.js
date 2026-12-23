// Each project needs a name, description, tags, and links.
// links can hold any number of { label, url } entries, or be empty.
// To add a project, copy a block and fill it in.
const projects = [
  {
    name: "Explainable AI for EEG Seizure Detection",
    description: "My undergraduate thesis. I trained logistic regression and random forest models to detect epileptic seizures from EEG data, then tested how well three explainable-AI methods explain their predictions to clinicians. SHAP was the most faithful, LIME the easiest to read and counterfactuals the most actionable, so I proposed combining them rather than picking one.",
    tags: ["Python", "Machine Learning", "Explainable AI", "SHAP", "LIME"],
    links: [
      { label: "Read the thesis", url: "/Undergrad_Thesis_Brett_Hobbs.pdf" },
    ],
  },
  {
    name: "Retrieval-Augmented Generation Research",
    description: "A two-semester research project with five other students at QMind, Queen's AI club. We co-wrote a paper proposing an improvement to retrieval-augmented generation, where a language model looks up relevant documents before it answers, and presented it at CUCAI, the Canadian Undergraduate Conference on AI.",
    tags: ["RAG", "LLMs", "Research", "Teamwork"],
    links: [], // add { label: "Read the paper", url: ... } once the PDF is found
  },
  {
    name: "Currie Custom Contracting",
    description: "Freelance client work: a full website for a contracting business in Milton, Ontario. I ran the whole project, from weekly meetings with the owner to launch, building a React front end with a REST API for user sign-in and stored data.",
    tags: ["React", "REST API", "SQL", "Freelance"], // swap "SQL" for "Firebase" if that's what package.json shows
    links: [],
  },
]

export default projects