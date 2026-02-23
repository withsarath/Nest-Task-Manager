import { IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { TaskPriority } from "src/enums/taskPriority.enum";

export class CreateTaskDto{
    
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsOptional()
    @IsEnum(TaskPriority)
    priority?: TaskPriority

    @IsOptional()
    @IsDateString()
    dueDate?: string
}