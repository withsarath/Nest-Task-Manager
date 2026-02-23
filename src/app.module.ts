import { Module } from '@nestjs/common';
import { TaskModule } from './tasks/task.modules';
import { MongooseModule } from '@nestjs/mongoose';


@Module({
  imports: [MongooseModule.forRoot("mongodb+srv://sarathzz:root44@nest-task-manager.xmkl8i8.mongodb.net/task-manager?appName=Nest-task-manager"),TaskModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
