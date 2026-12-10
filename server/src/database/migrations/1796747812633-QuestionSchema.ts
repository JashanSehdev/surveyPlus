import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class QuestionSchema1796747812633 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'questions',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name: 'title',
            type: 'varchar',
          },
          {
            name: 'survey_id',
            type: 'uuid',
          },
          {
            name: 'type',
            type: 'enum',
            enum: ['MULTI_SELECT', 'RATING', 'TEXT'],
            enumName : 'question_type_enum'
          },

          {
            name: 'is_mandatory',
            type: 'boolean',
          },
          {
            name: 'position',
            type: 'integer',
          },


        ],
        foreignKeys: [
          {
            name: 'fk_survey_questions',
            columnNames: ['survey_id'],
            referencedColumnNames: ['id'],
            referencedTableName: 'surveys',
          },
        ],
        uniques:[
            {
                name : 'unique position',
                columnNames : ['survey_id', 'position']
            },
            {
                name : 'unique_questions',
                columnNames : ['id', 'survey_id']
            }
        ]
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query ('DROP TYPE IF EXISTS "question_type_enum"')
    await queryRunner.dropTable('questions')
  }
}
