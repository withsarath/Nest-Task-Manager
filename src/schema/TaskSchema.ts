import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { TaskPriority } from "src/enums/taskPriority.enum";

@Schema()
export class Task{
   
    @Prop({required: true})
    title: string
   
    @Prop({required: true})
    description?: string

    @Prop({enum: TaskPriority,
        default: TaskPriority.MEDIUM
    })
    priority: TaskPriority

    @Prop()
    dueDate: Date

}

export const TaskSchema = SchemaFactory.createForClass(Task)