import { BarChart3, Brain, TrendingUp } from 'lucide-react';
import meImg from '../../assets/me-c.jpeg';


export function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-24 bg-white">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-900 rounded-full text-3xl font-medium mb-9">
            About Me
          </span>
          <h2 className="text-4xl md:text-6xl text-gray-900 font-bold">
            Turning Data Into <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Decisions</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <img
              src={meImg}  
              alt="My photo"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover relative z-10 ring-4 ring-white"
            />
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <span className="text-2xl">🎯</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Data analytics professional</h3>
                <p className="text-gray-600 leading-relaxed">
                  Supporting diverse research-driven and operational projects across education, 
                  agriculture, economic, public sectors, and commercial operations.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <span className="text-2xl">💼</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Commercial Analytics</h3>
                <p className="text-gray-600 leading-relaxed">
                  Delivered end-to-end commercial analytics projects for a leading FMCG company,
                  generating actionable insights that improved business growth and operational efficiency..
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Academic Excellence</h3>
                <p className="text-gray-600 leading-relaxed">
                  Bachelor of Science in Applied Statistics with Computing from Moi University, 
                  with strong skills in statistical analysis and data analytics.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 text-center">Data Analysis</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Analyzing and interpreting datasets using SQL, Excel, and statistical techniques to generate actionable insights..
              </p>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative p-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 text-center">Data Visualization</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Creating interactive dashboards with Power BI and Tableau that tell compelling data stories.
              </p>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 text-center">Machine Learning</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Developing predictive models for classification, regression, and NLP applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}