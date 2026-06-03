import SectionHeader from "./SectionHeader";

const contributors = [
  {
    name: "Muhammad Talha",
    work: "Frontend layout, dashboard UI, page sections, responsiveness, and final visual polish.",
  },
  {
    name: "Talha Farooq",
    work: "Frontend controls, validation, API integration, prediction cards, and charts.",
  },
  {
    name: "Husnain Aslam",
    work: "3D interactive simulation, presentation, and report.",
  },
  {
    name: "Shoaib Hamza",
    work: "3D interactive simulation, presentation, and report.",
  },
  {
    name: "M. Talha Farooqi",
    work: "Dataset, EDA, ML model training, and FastAPI backend.",
  },
];

export default function ContributorsSection() {
  return (
    <section id="contributors" className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeader
        label="Contributors"
        title="Team Contributions"
        description="Each team member's contribution to the Solar PV Digital Twin project."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {contributors.map((person) => (
          <div
            key={person.name}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <h3 className="text-xl font-semibold text-white">{person.name}</h3>
            <p className="mt-2 text-slate-400">{person.work}</p>
          </div>
        ))}
      </div>
    </section>
  );
}