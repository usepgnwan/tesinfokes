import { DataTypes, Model, Optional } from 'sequelize';
import db from '../config/connection';


interface FolderAttr{
    id:number;
    title:string; 
    slug:string; 
    file:string; 
    ext:string; 
    parent_id:number; 
    created_at?: Date;
    updated_at?: Date;
}

interface FolderCreateAttr extends Optional<FolderAttr, 'id' |   'created_at' | 'updated_at'> {}

class FolderModel extends Model<FolderAttr, FolderCreateAttr> implements FolderAttr {
  public id!: number; 
  public title!: string; 
  public slug!: string; 
  public file!: string; 
  public ext!: string; 
  public parent_id!: number; 
  public created_at?: Date;
  public updated_at?: Date;
}


FolderModel.init({
     id:  {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      title: {
        type: DataTypes.STRING,
        allowNull: true
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: true
      },
      file: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      ext: {
        type: DataTypes.STRING,
        allowNull: true
      },
      parent_id: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      created_at: {
        type: DataTypes.DATE,  
        allowNull: true,
      },
      updated_at: {
        type: DataTypes.DATE, 
        allowNull: true,
      }
},
  {
    sequelize: db.getSequelize(),
    modelName: 'FolderModel',
    tableName: 'tbl_folder',
    timestamps: true,   
    createdAt: 'created_at',     
    updatedAt: 'updated_at',
    underscored: true,
  }
)

export {FolderModel , FolderAttr};