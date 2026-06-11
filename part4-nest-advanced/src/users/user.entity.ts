import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class User {
  @ApiProperty({ example: 1, description: 'ID của user' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Nguyen Van A', description: 'Tên của user' })
  @Column()
  name: string;

  @ApiProperty({ example: 'user@gmail.com', description: 'Email của user' })
  @Column({ unique: true })
  email: string;

  @ApiProperty({ example: true, description: 'Trạng thái hoạt động' })
  @Column({ default: true })
  isActive: boolean;
}
