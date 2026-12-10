import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class AnswersSchema1796749615807 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'answers',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name: 'survey_id',
            type: 'uuid',
          },
          {
            name: 'response_id',
            type: 'uuid',
          },
          {
            name: 'question_id',
            type: 'uuid',
          },
          {
            name: 'text_value',
            type: 'varchar',
          },
          {
            name: 'rating_value',
            type: 'integer',
            isNullable : true
          },
        ],
        
        foreignKeys: [
          {
            name: 'fk_answers_survey',
            columnNames: ['survey_id'],
            referencedTableName: 'surveys',
            referencedColumnNames: ['id'],
          },
          {
            name: 'fk_answers_response_survey',
            columnNames: ['response_id', 'survey_id'],
            referencedTableName: 'responses',
            referencedColumnNames: ['id', 'survey_id'],
          },
          {
            name: 'fk_answers_question_survey',
            columnNames: ['question_id', 'survey_id'],
            referencedTableName: 'questions',
            referencedColumnNames: ['id', 'survey_id'],
          },
        ],

        checks: [
          {
            name: 'ck_rating_boundary',
            expression: 'rating_value >= 1 AND rating_value <= 5',
          },
        ],
        uniques: [
          {
            name: 'uq_answers_response_survey',
            columnNames: ['response_id', 'survey_id'],
          },
          {
            name: 'uq_answers_response_question',
            columnNames: ['response_id', 'question_id'],
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('answers');
  }
}
