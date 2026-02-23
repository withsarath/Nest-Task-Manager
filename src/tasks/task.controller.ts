import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  Param,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/CreateTaskDto';
import mongoose from 'mongoose';
import { UpdateTaskDto } from './dto/UpdateTaskDto';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  createTask(@Body() createTaskDto: CreateTaskDto) {
    return this.taskService.createTask(createTaskDto);
  }

  @Get()
  getTasks() {
    return this.taskService.getTasks();
  }

  @Get(':id')
  async getTaskById(@Param('id') id: string) {
    const isValid = mongoose.Types.ObjectId.isValid(id);
    if (!isValid) {
      throw new HttpException('Invaild id ', 404);
    }
    const task = await this.taskService.getTaskById(id);
    if (!task) {
      throw new HttpException('task is not found ', 404);
    }
    return task;
  }

  @Patch()
  @UsePipes(new ValidationPipe())
  async updateTask(
    @Body() updateTaskDto: UpdateTaskDto,
    @Param('id') id: string,
  ) {
    const isValid = mongoose.Types.ObjectId.isValid(id);
    if (!isValid) {
      throw new HttpException('Invaild id ', 404);
    }
    const updatedTask = await this.taskService.updateTask(id, updateTaskDto);
    if (!updatedTask) {
      throw new HttpException('user is not found ', 404);
    }
    return updatedTask;
  }

  @Delete()
  async deleteTask(@Param('id') id: string) {
    const isValid = mongoose.Types.ObjectId.isValid(id);
    if (!isValid) {
      throw new HttpException('Invaild id ', 404);
    }
    const deletedTask = await this.taskService.deleteTask(id);
    if (!deletedTask) {
      throw new HttpException('Task not found!', 404);
    }
    return deletedTask; 
  }
}
