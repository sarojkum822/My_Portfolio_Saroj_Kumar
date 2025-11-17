import { motion } from 'framer-motion'
import { FaReact, FaNode, FaJava, FaDatabase, FaCode, FaServer } from 'react-icons/fa'
import { SiMongodb, SiMysql, SiSpringboot, SiExpress, SiTailwindcss, SiRedux } from 'react-icons/si'
import { SkillsIllustration } from './Illustrations'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: FaCode,
      skills: ['JavaScript (ES6+)', 'Java', 'C', 'SQL', 'C#'],
      color: 'from-gray-400 to-gray-600'
    },
    {
      title: 'Frontend Development',
      icon: FaReact,
      skills: ['React.js', 'Redux', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Shadcn/UI'],
      color: 'from-gray-500 to-gray-700'
    },
    {
      title: 'Backend Development',
      icon: FaServer,
      skills: ['Node.js', 'Express.js', 'Spring Boot', 'Spring MVC', 'Servlets', 'JSP', 'J2EE', 'RESTful APIs', 'Microservices'],
      color: 'from-gray-600 to-gray-800'
    },
    {
      title: 'Databases & Tools',
      icon: FaDatabase,
      skills: ['MongoDB', 'MySQL', 'JDBC', 'Git', 'GitHub', 'Postman'],
      color: 'from-gray-400 to-gray-700'
    },
    {
      title: 'Core CS',
      icon: FaCode,
      skills: ['Data Structures and Algorithms', 'OOPs', 'Operating Systems', 'DBMS', 'Web Services (REST)'],
      color: 'from-gray-500 to-gray-800'
    }
  ]

  return (
    <section id="skills" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-6">
            <SkillsIllustration className="w-32 h-32 opacity-60" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Technical Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 card-hover group"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="text-gray-900 dark:text-white text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                    className="px-3 py-1 bg-gray-200 dark:bg-white/5 border-2 border-gray-300 dark:border-white/10 rounded-full text-sm text-gray-800 dark:text-gray-300 font-medium hover:border-gray-500 dark:hover:border-white/50 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

