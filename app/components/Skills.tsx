export function Skills() {
  const skillCategories = [
    {
      title: 'Programming & Analytics',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'SQL (T-SQL)', level: 95 },
        { name: 'R', level: 85 },
        { name: 'DAX', level: 88 },
      ],
    },
    {
      title: 'BI & Visualization',
      skills: [
        { name: 'Power BI', level: 95 },
        { name: 'Tableau', level: 88 },
        { name: 'Excel', level: 92 },
        { name: 'Data Modeling', level: 85 },
      ],
    },
    {
      title: 'Databases & Cloud',
      skills: [
        { name: 'SQL Server', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 82 },
        { name: 'Azure', level: 80 },
      ],
    },
    {
      title: 'Machine Learning',
      skills: [
        { name: 'Classification', level: 88 },
        { name: 'Regression', level: 90 },
        { name: 'NLP', level: 82 },
        { name: 'Neural Networks', level: 78 },
      ],
    },
    {
      title: 'Statistical Tools',
      skills: [
        { name: 'STATA', level: 85 },
        { name: 'SPSS', level: 82 },
        { name: 'Statistical Analysis', level: 90 },
        { name: 'Exploratory Data Analysis', level: 92 },
      ],
    },
    {
      title: 'Data Engineering',
      skills: [
        { name: 'ETL/ELT', level: 88 },
        { name: 'Data Warehousing', level: 85 },
        { name: 'Git', level: 80 },
        { name: 'Automation', level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-5xl text-center mb-16 text-gray-900">
          Skills & Expertise
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <h3 className="text-2xl mb-6 text-gray-900">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}