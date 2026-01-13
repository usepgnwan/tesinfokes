import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Infokes Tes',
      version: '1.0.0',
      description: 'A simple CRUD API with Express and Sequelize (SQLite)',
    },
    
  },
  apis: ['./router/*.ts'],
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;