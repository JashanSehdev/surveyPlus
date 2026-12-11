import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class UserSchema1796723230420 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name: 'username',
            type: 'varchar',
          },
          {
            name: 'email',
            type: 'varchar',
            isUnique: true,
          },
          {
            name: 'role',
            type: 'enum',
            enum: ['ADMIN', 'CREATOR', 'STUDENT'],
            enumName: 'user_role_enum',
          },
          {
            name: 'password_hash',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'card_id',
            type: 'varchar',
            isUnique: true,
            isNullable: true,
          },
          {
            name: 'is_active',
            type: 'boolean',
            default: true,
          },
          {
            name: 'program',
            type: 'enum',
            enum: ['BTECH', 'MTECH'],
            isNullable: true,
            enumName: 'user_program_enum',
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
        checks: [
          {
            name: 'CHK_users_role_credentials',
            expression: `
                (
                    role = 'STUDENT'
                    AND card_id IS NOT NULL
                    AND program IS NOT NULL
                )
                OR
                (
                    role <> 'STUDENT'
                    AND password_hash IS NOT NULL
                )
            `,
          },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropCheckConstraint(
      'users',
      'CHK_users_role_credentials',
    );
    await queryRunner.dropTable('users');
    await queryRunner.query(`DROP TYPE IF EXISTS "user_role_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "user_program_enum"`);
  }
}
