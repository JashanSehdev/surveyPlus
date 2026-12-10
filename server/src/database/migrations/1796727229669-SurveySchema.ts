import { ForeignKey, MigrationInterface, QueryRunner, Table } from "typeorm";

export class SurveySchema1796727229669 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
                    new Table ({
                        name : 'surveys',
                        columns : [
                            {
                                name : 'id',
                                type : 'uuid',
                                isPrimary : true,
                                isGenerated : true,
                                generationStrategy : 'uuid'
                            }, 
                            {
                                name : 'title',
                                type : 'varchar',
                            },
                            {
                                name : 'description',
                                type : 'varchar',
                                isNullable : true
                            },
                            {
                                name : 'program',
                                type : 'enum',
                                enum : ['BTECH', 'MTECH'],
                                enumName : 'survey_program_enum'
                            },
                            {
                                name : 'created_by',
                                type : 'uuid',
                            },
                            {
                                name : 'status',
                                type : 'enum',
                                enum : ['PUBLISHED', 'DRAFT'],
                                default : "'DRAFT'",
                                enumName : "survey_status_enum"
                            },
                            {
                                name : 'is_deactivated',
                                type : 'boolean',
                                default : false
                            },
                            {
                                name : 'max_attempts',
                                type : 'integer',
                                default : 2,
                                //check pending
                            },
                            {
                                name : 'is_anonymous',
                                type : 'boolean',
                            },
                            {
                                name : 'activation_time',
                                type : 'timestamp'
                            },
                            {
                                name : 'expiration_time',
                                type : 'timestamp'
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
                        ],
                        foreignKeys : [
                            {
                                name : 'fk_user_survey',
                                columnNames : ['created_by'],
                                referencedColumnNames: ['id'],
                                referencedTableName : 'users'
                            }
                        ],
                        checks : [
                            {
                                name : 'ck_max_attempts',
                                expression : 'max_attempts >= 1 AND max_attempts <= 3'
                            },
                            {
                                name : 'ck_survey_timeline',
                                expression : `expiration_time > activation_time`
                            }
                        ]
                    })
                )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("surveys")
        await queryRunner.query(`DROP TYPE IF EXISTS "survey_status_enum"`);
        await queryRunner.query(`DROP TYPE IF EXISTS "survey_program_enum"`);
    }

}
