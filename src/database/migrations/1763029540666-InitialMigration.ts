import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1763029540666 implements MigrationInterface {
    name = 'InitialMigration1763029540666'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "permissions" ADD "parent_name" character varying`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "is_granted_by_default" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD "order" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "permissions" ALTER COLUMN "module" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "FK_abb3d1c01457fb2fb4013b72080" FOREIGN KEY ("parent_name") REFERENCES "permissions"("name") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "FK_abb3d1c01457fb2fb4013b72080"`);
        await queryRunner.query(`ALTER TABLE "permissions" ALTER COLUMN "module" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "order"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "is_granted_by_default"`);
        await queryRunner.query(`ALTER TABLE "permissions" DROP COLUMN "parent_name"`);
    }

}
