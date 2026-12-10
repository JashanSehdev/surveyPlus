import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class AnswersSchema1796749615807 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
                            new Table ({
                                name : 'answers',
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
                                        name : 'response_id',
                                        type : 'uuid',
                                    },
                                    {
                                        name : 'question_id',
                                        type : 'uuid',
                                    },
                                    {
                                        name : 'text_value',
                                        type : 'varchar',
                                    },
                                    {
                                        name : 'rating_value',
                                        type : 'integer'
                                    }
                                ],
                                foreignKeys : [
                                    {
                                        name : 'fk_survey_answers',
                                        columnNames : ['survey_id'],
                                        referencedColumnNames: ['id'],
                                        referencedTableName : 'surveys'
                                    },
                                    {
                                        name : 'fk_response_answers',
                                        columnNames : ['response_id'],
                                        referencedColumnNames : ['id'],
                                        referencedTableName : 'responses'
                                    }
                                ],
                                checks : [
                                    {
                                        name : 'ck_rating_boundary',
                                        expression : 'rating_value >= 1 AND rating_value <= 5'
                                    },
                                ],
                                uniques : [
                                    {
                                        name : 'uq_answer_response_question',
                                        columnNames : ['id', 'survey_id']
                                    },
                                    {
                                        name : 'uq_answer_response',
                                        columnNames : ['question_id', 'response_id']
                                    }
                                ]
                            })
                        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('answers')
    }

}
