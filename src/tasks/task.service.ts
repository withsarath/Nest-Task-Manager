import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task } from 'src/schema/TaskSchema';
import { CreateTaskDto } from './dto/CreateTaskDto';
import { UpdateTaskDto } from './dto/UpdateTaskDto';

@Injectable()
export class TaskService {
  constructor(@InjectModel(Task.name) private TaskModel: Model<Task>) {}

  async createTask(createTaskDto: CreateTaskDto) {
    const task = new this.TaskModel(createTaskDto);
    return await task.save();
  }

  async getTasks(){
    return await this.TaskModel.find()
  }

  async getTaskById(id: string){
    return await this.TaskModel.findById(id)
  }

  async updateTask(id: string, updateTaskDto: UpdateTaskDto){
    return await this.TaskModel.findByIdAndUpdate(id, updateTaskDto, {new: true})
  }

  async deleteTask(id: string){
    return await this.TaskModel.findByIdAndDelete(id)
  }
  
}
