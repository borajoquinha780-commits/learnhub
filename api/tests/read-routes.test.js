// Testa as rotas HTTP sem usar a base de dados real (modelos simulados).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
Object.assign(process.env,{DB_NAME:'lms',DB_USER:'test',DB_PASSWORD:'test',DB_HOST:'localhost',DB_PORT:'5432'});
const Course = require('../src/models/Course');
const Module = require('../src/models/Module');
const Lesson = require('../src/models/Lesson');

test('Rotas de leitura do catálogo', async () => {
  Course.findAll = async () => [{id:1,title:'HTML',description:'Introdução'}];
  Course.findByPk = async id => Number(id)===1 ? {id:1,title:'HTML',description:'Introdução'} : null;
  Module.findAll = async () => [{id:2,title:'Primeiros passos',courseId:1}];
  Module.findByPk = async id => Number(id)===2 ? {id:2,title:'Primeiros passos'} : null;
  Lesson.findAll = async () => [{id:3,title:'Introdução',moduleId:2,order:1}];
  const app = express();
  app.use('/courses', require('../src/routes/courseRoutes'));
  app.use(require('../src/routes/moduleRoutes'));
  app.use(require('../src/routes/lessonRoutes'));
  const server = await new Promise(resolve=>{const s=app.listen(0,'127.0.0.1',()=>resolve(s));});
  try {
    const base = 'http://127.0.0.1:'+server.address().port;
    for (const [path, status, expected] of [
      ['/courses',200,'HTML'],
      ['/courses/1',200,'HTML'],
      ['/courses/1/modules',200,'Primeiros passos'],
      ['/modules/2/lessons',200,'Introdução'],
      ['/courses/99',404,'Curso não encontrado.'],
      ['/modules/99/lessons',404,'Módulo não encontrado.']
    ]) {
      const res = await fetch(base+path);
      assert.equal(res.status,status,path);
      const body = await res.json();
      assert.equal(status===404?body.error:Array.isArray(body)?body[0].title:body.title,expected,path);
    }
    Course.findAll=async()=>[];
    const empty=await fetch(base+'/courses');
    assert.deepEqual(await empty.json(),[]);
    Course.findAll=async()=>{throw new Error('test');};
    const failed=await fetch(base+'/courses');
    assert.equal(failed.status,500);
  } finally { await new Promise(resolve=>server.close(resolve)); }
});
