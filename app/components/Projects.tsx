import { ExternalLink, Github } from 'lucide-react';

// Import images
import project1Img from '../../assets/project1.jpeg'
import project2Img from '../../assets/project2.jpeg'
import project3Img from '../../assets/project3.jpeg'
import project4Img from '../../assets/project4.jpeg'
import project5Img from '../../assets/project5.jpg'
import project6Img from '../../assets/project6.jpg'

export function Projects() {
  const projects = [
    {
      title: 'Commercial Sales Analytics System',
      description: 'End-to-end analytics platform for Bidco Africa Ltd with automated reporting workflows, sales vs. target trackers, and interactive dashboards for regional teams and leadership.',
      image: project1Img,
      technologies: ['Power BI', 'Python', 'SQL Server', 'Excel'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Education Analytics Dashboard',
      description: 'Built interactive Power BI and Tableau dashboards at Verb Education analyzing KPIs, performance trends, and user behavior. Reduced report preparation time by 70% and improved data visibility by 30%.',
      image: project2Img,
      technologies: ['Power BI', 'Tableau', 'MongoDB', 'SQL'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Predictive Analytics for Employee Attrition',
      description: 'Developed machine learning models to analyze employee attrition patterns, identifying key risk drivers and reducing staff turnover by 15% through data-driven intervention strategies.',
      image: project3Img,
      technologies: ['Python', 'Machine Learning', 'Classification', 'Feature Engineering'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Sentiment Analysis & NLP',
      description: 'Designed and built production-ready ML models achieving 90% accuracy in sentiment analysis of customer reviews, delivering insights that improved service quality by 20%.',
      image: project4Img,
      technologies: ['Python', 'NLP', 'Machine Learning', 'Text Analytics'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Financial Data Management System',
      description: 'Enhanced financial data management processes for County Government of Kericho, reducing data processing time by 20% and automating reporting processes.',
      image: project5Img,
      technologies: ['SQL', 'Excel', 'Data Validation', 'Reporting'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'House Price Prediction Model',
      description: 'End-to-end predictive analytics project using linear regression to forecast house prices. Included data collection, cleaning, exploratory analysis, and model validation.',
      image: project6Img,
      technologies: ['Python', 'Regression', 'Feature Engineering', 'Model Validation'],
      liveUrl: '#',
      githubUrl: '#',
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20 bg-white">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-5xl text-center mb-16 text-gray-900">
          Samples of my projects
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl mb-2 text-gray-900">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Details
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-700 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}