import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { EUserRole } from "../../enum/users.role.enum.js";
import { EProgram } from "../../enum/users.program.enum.js";

@Entity('users')
export class User {

    @PrimaryGeneratedColumn('uuid')
    id : string

    @Column({type : 'varchar'})
    username : string

    @Column ({type : 'varchar', unique : true})
    email : string

    @Column ({type : 'varchar', unique : true})
    card_id : string

    @Column({type : 'enum', enum : EUserRole})
    role : EUserRole

    @Column({type : 'varchar', nullable: true})
    password_hash : string

    @Column({type : 'boolean'})
    is_active : boolean

    @Column({type : 'enum',enumName: 'user_program_enum ', enum : EProgram, nullable : true })
    program : EProgram

    @CreateDateColumn()
    created_at : Date

    @UpdateDateColumn()
    updated_at : Date
}
