import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class QuestionOptions1796748772963 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
              new Table({
                name: 'question_options',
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
                    name: 'question_id',
                    type: 'uuid',
                  },
          
        
                  {
                    name: 'value',
                    type: 'varchar',
                  },
        
                ],
                foreignKeys: [
                  {
                    name: 'fk_question_options',
                    columnNames: ['question_id'],
                    referencedColumnNames: ['id'],
                    referencedTableName: 'questions',
                  },
                ],
                uniques:[
                    {
                        name : 'unique options',
                        columnNames : ['question_id', 'title']
                    },
                ]
              }),
            );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("question_options")
    }

}
