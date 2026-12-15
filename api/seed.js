// Dados fictícios para testar o catálogo sem expor dados pessoais.
require('dotenv').config();
const sequelize = require('./src/config/database');
const User = require('./src/models/User');
const Course = require('./src/models/Course');
const Module = require('./src/models/Module');
const Lesson = require('./src/models/Lesson');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    const [instructor] = await User.findOrCreate({
      where: { email: 'instrutor@learnhub.example' },
      defaults: { name: 'Instrutor LearnHub', role: 'instructor' }
    });
    for (const [title, description, lessons] of [
      ['Introdução ao HTML', 'Aprende a estruturar páginas web com HTML semântico.', ['Elementos HTML', 'Estrutura de uma página']],
      ['CSS na prática', 'Cria layouts responsivos com Flexbox e Grid.', ['Flexbox', 'CSS Grid']],
      ['Fundamentos de JavaScript', 'Conhece variáveis, funções e eventos do DOM.', ['Variáveis e funções', 'Eventos do DOM']]
    ]) {
      const [course] = await Course.findOrCreate({where:{title,instructorId:instructor.id}, defaults:{description}});
      const [module] = await Module.findOrCreate({where:{title:'Primeiros passos',courseId:course.id}});
      for (const [i, name] of lessons.entries()) {
        await Lesson.findOrCreate({where:{moduleId:module.id,order:i+1},defaults:{title:name,type:'text',content:'Conteúdo introdutório a desenvolver.'}});
      }
    }
    console.log('Cursos fictícios preparados.');
  } catch(e) { console.error(e.message); process.exitCode = 1; }
  finally { await sequelize.close(); }
}
seed();
