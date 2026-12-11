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

    @Column ({type : 'varchar', unique : true, nullable :true})
    card_id : string | null

    @Column({type : 'enum', enum : EUserRole, enumName : 'user_role_enum'})
    role : EUserRole

    @Column({type : 'varchar', nullable: true})
    password_hash : string | null

    @Column({type : 'boolean'})
    is_active : boolean

    @Column({type : 'enum',enumName: 'user_program_enum', enum : EProgram, nullable : true })
    program : EProgram | null

    @CreateDateColumn()
    created_at : Date

    @UpdateDateColumn()
    updated_at : Date
}
