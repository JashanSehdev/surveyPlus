import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class UserSchema1796723230420 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table ({
                name : 'users',
                columns : [
                    {
                        name : 'id',
                        type : 'uuid',
                        isPrimary : true,
                        isGenerated : true,
                        generationStrategy : 'uuid'
                    }, 
                    {
                        name : 'username',
                        type : 'varchar',
                    },
                    {
                        name : 'email',
                        type : 'varchar',
                        isUnique : true
                    },
                    {
                        name : 'role',
                        type : 'enum',
                        enum : ['ADMIN', 'CREATOR', 'STUDENT'],
                        default : "'CREATOR'",
                        enumName : 'user_role_enum'
                    },
                    {
                        name : 'password_hash',
                        type : 'varchar',
                        isNullable : true,
                    },
                    {
                        name : 'card_id',
                        type : 'varchar',
                        isUnique : true,
                        isNullable : true
                    },
                    {
                        name : 'is_active',
                        type : 'boolean',
                        default : true
                    },
                    {
                        name : 'program',
                        type : 'enum',
                        enum : ['BTECH', 'MTECH'],
                        isNullable : true,
                        enumName : 'user_program_enum'
                    },
                    {
                        name : 'created_at',
                        type : 'timestamp',
                        default : 'CURRENT_TIMESTAMP'
                    },
                    {
                        name : 'updated_at',
                        type : 'timestamp',
                        default : 'CURRENT_TIMESTAMP'
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TYPE IF EXISTS "user_role_enum"`);
        await queryRunner.query(`DROP TYPE IF EXISTS "user_program_enum"`);
        await queryRunner.dropTable('users')
    }

}
