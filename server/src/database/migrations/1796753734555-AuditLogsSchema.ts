import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class AuditLogsSchema1796753734555 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'audit_logs',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name : 'action',
            type : 'varchar'
          },
          {
            name: 'actor_id',
            type: 'uuid',
            
          },
          {
            name: 'target_type',
            type: 'varchar',
          },
          {
            name: 'target_id',
            type: 'uuid',
            isNullable: true
          },
    
          {
            name: 'created_at',
            type: 'timestamp',
            default : 'now()'
          },
        ],
        foreignKeys: [
          {
            name: 'fk_user_refreshToken',
            columnNames: ['actor_id'],
            referencedColumnNames: ['id'],
            referencedTableName: 'users',
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('audit_logs')
  }
}
