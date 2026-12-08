import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class AnswerOptionsSchema1796750112053 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'answer_options',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name: 'answer_id',
            type: 'uuid',
          },
          {
            name: 'option_id',
            type: 'uuid',
          },
        ],
        foreignKeys: [
          {
            name: 'fk_answers_option',
            columnNames: ['answer_id'],
            referencedColumnNames: ['id'],
            referencedTableName: 'answers',
          },
          {
            name: 'fk_question_option',
            columnNames: ['option_id'],
            referencedColumnNames: ['id'],
            referencedTableName: 'question_options',
          },
        ],
        uniques: [
          {
            name: 'unique_options',
            columnNames: ['option_id', 'answer_id'],
          }
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('answer_options');
  }
}
