import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './docs/swagger';
import { FolderController } from './router/FolderController';
import cors from 'cors';
import db from './config/connection';
 
dotenv.config();
const app = express();
const SECRET_KEY =  process.env.SECRET_KEY 
const PORT =  process.env.PORT 
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Accept',
    'secret-header'
  ]
}));
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }))  
const routefolder = new FolderController(express,SECRET_KEY); 
app.use(bodyParser.json());  
app.set("query parser", require("qs").parse);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); 
app.use('/data',routefolder.getRouter()); 
 
(async () => {
  await db.syncModels();  
  app.listen(PORT, () => {
    console.log(`Server Running at http://localhost:${PORT}`);
  });
})();