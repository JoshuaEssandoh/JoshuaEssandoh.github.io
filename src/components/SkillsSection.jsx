export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary text-glow">Skills</span>
        </h2>

        <div className="grid gap-5 text-left md:grid-cols-2">
          {[
            ["Languages", "Python, Java, JavaScript, C++, SQL, R, MATLAB, PHP, ColdFusion, Verilog"],
            ["Machine learning & data", "PyTorch, TensorFlow, scikit-learn, pandas, NumPy, Matplotlib, Plotly, Excel"],
            ["Web & cloud", "React, Node.js, Flask, Streamlit, HTML, CSS, Tailwind, SQLite, Google Cloud, AWS"],
            ["Tools & engineering", "Git, GitHub, GitLab, Docker, Linux, JUnit, Figma, Quartus, SOLIDWORKS, Arduino"],
          ].map(([title, tools]) => (
            <div key={title} className="gradient-border rounded-2xl p-6">
              <h3 className="mb-2 font-semibold text-primary">{title}</h3>
              <p className="leading-relaxed text-foreground/80">{tools}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}