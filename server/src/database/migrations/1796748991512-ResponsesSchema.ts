import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class ResponsesSchema1796748991512 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
         await queryRunner.createTable(
                    new Table ({
                        name : 'responses',
                        columns : [
                            {
                                name : 'id',
                                type : 'uuid',
                                isPrimary : true,
                                isGenerated : true,
                                generationStrategy : 'uuid'
                            }, 
                            {
                                name : 'survey_id',
                                type : 'uuid',
                            },
                            {
                                name : 'respondent_id',
                                type : 'uuid',
                            },
                            {
                                name : 'attempt_no',
                                type : 'integer',
                            },
                            {
                                name : 'submitted_at',
                                type : 'timestamp',
                                default : 'CURRENT_TIMESTAMP'
                            },
                        ],
                        foreignKeys : [
                            {
                                name : 'fk_survey_responses',
                                columnNames : ['survey_id'],
                                referencedColumnNames: ['id'],
                                referencedTableName : 'surveys'
                            },
                            {
                                name : 'fk_user_response',
                                columnNames : ['respondent_id'],
                                referencedColumnNames : ['id'],
                                referencedTableName : 'users'
                            }
                        ],
                        checks : [
                            {
                                name : 'ck_attempts_boundary',
                                expression : 'attempt_no >= 1'
                            },
                        ],
                        uniques : [
                            {
                                name : 'unique answers',
                                columnNames : ['id', 'survey_id']
                            },
                            {
                                name : 'unique_response',
                                columnNames : ['survey_id', 'respondent_id', 'attempt_no']
                            }
                        ]
                    })
                )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('responses')
    }

}
