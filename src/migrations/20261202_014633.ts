import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "product_projects_related_works" DROP CONSTRAINT "product_projects_related_works_related_work_id_product_projects_id_fk";
  
  ALTER TABLE "edtech_projects_related_works" DROP CONSTRAINT "edtech_projects_related_works_related_work_id_edtech_projects_id_fk";
  
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "project_pages_blocks_horizontal_gallery_items_images_image_id_media_id_fk";
  
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "project_pages_blocks_horizontal_gallery_items_images_parent_id_fk";
  
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" DROP CONSTRAINT "project_pages_blocks_equal_height_images_items_images_image_id_media_id_fk";
  
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" DROP CONSTRAINT "project_pages_blocks_equal_height_images_items_images_parent_id_fk";
  
  ALTER TABLE "project_pages_blocks_image_with_text_overlay" DROP CONSTRAINT "project_pages_blocks_image_with_text_overlay_image_id_media_id_fk";
  
  ALTER TABLE "uiux_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "uiux_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk";
  
  ALTER TABLE "uiux_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "uiux_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk";
  
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk";
  
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_parent_id_fk";
  
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk";
  
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_images_parent_id_fk";
  
  ALTER TABLE "edtech_blogs_blocks_image_with_text_overlay" DROP CONSTRAINT "edtech_blogs_blocks_image_with_text_overlay_image_id_media_id_fk";
  
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk";
  
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_images_parent_id_fk";
  
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "product_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk";
  
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "product_blogs_blocks_equal_height_images_items_images_parent_id_fk";
  
  ALTER TABLE "product_blogs_blocks_image_with_text_overlay" DROP CONSTRAINT "product_blogs_blocks_image_with_text_overlay_image_id_media_id_fk";
  
  ALTER TABLE "all_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "all_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk";
  
  ALTER TABLE "all_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "all_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk";
  
  DROP INDEX "project_pages_blocks_horizontal_gallery_items_images_parent_id_idx";
  DROP INDEX "project_pages_blocks_equal_height_images_items_images_parent_id_idx";
  DROP INDEX "uiux_blogs_blocks_equal_height_images_items_images_parent_id_idx";
  DROP INDEX "edtech_blogs_blocks_horizontal_gallery_items_images_parent_id_idx";
  DROP INDEX "edtech_blogs_blocks_equal_height_images_items_images_parent_id_idx";
  DROP INDEX "product_blogs_blocks_horizontal_gallery_items_images_parent_id_idx";
  DROP INDEX "product_blogs_blocks_equal_height_images_items_images_parent_id_idx";
  ALTER TABLE "product_projects_related_works" ADD CONSTRAINT "product_projects_related_works_related_work_id_prod_cf7efa93_fk" FOREIGN KEY ("related_work_id") REFERENCES "public"."product_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_projects_related_works" ADD CONSTRAINT "edtech_projects_related_works_related_work_id_edtec_26ca6e27_fk" FOREIGN KEY ("related_work_id") REFERENCES "public"."edtech_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "project_pages_blocks_horizontal_gallery_items_image_3510ed31_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_horizontal_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "project_pages_blocks_horizontal_gallery_items_image_e5d58461_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" ADD CONSTRAINT "project_pages_blocks_equal_height_images_items_imag_a9ba9883_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_equal_height_images_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" ADD CONSTRAINT "project_pages_blocks_equal_height_images_items_imag_fac1d24f_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_image_with_text_overlay" ADD CONSTRAINT "project_pages_blocks_image_with_text_overlay_image__6cd5cfc7_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "uiux_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "uiux_blogs_blocks_horizontal_gallery_items_images_i_58e412c4_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "uiux_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "uiux_blogs_blocks_equal_height_images_items_images__6c8a90ac_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_d28f2e76_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."edtech_blogs_blocks_horizontal_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_ed0dfdf6_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_image_36bc5f46_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."edtech_blogs_blocks_equal_height_images_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_image_aeeaeb26_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_image_with_text_overlay" ADD CONSTRAINT "edtech_blogs_blocks_image_with_text_overlay_image_i_609faa2c_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_image_8d8bf826_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_blogs_blocks_horizontal_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_image_203ce106_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "product_blogs_blocks_equal_height_images_items_imag_d9d7ee56_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_blogs_blocks_equal_height_images_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "product_blogs_blocks_equal_height_images_items_imag_019024d6_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_image_with_text_overlay" ADD CONSTRAINT "product_blogs_blocks_image_with_text_overlay_image__79dd497c_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "all_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "all_blogs_blocks_horizontal_gallery_items_images_im_73da0fae_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "all_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "all_blogs_blocks_equal_height_images_items_images_i_1900515e_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "project_pages_blocks_horizontal_gallery_items_imag_3804c5f9_idx" ON "project_pages_blocks_horizontal_gallery_items_images" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_equal_height_images_items_ima_a7882727_idx" ON "project_pages_blocks_equal_height_images_items_images" USING btree ("_parent_id");
  CREATE INDEX "uiux_blogs_blocks_equal_height_images_items_images_1bfcdf26_idx" ON "uiux_blogs_blocks_equal_height_images_items_images" USING btree ("_parent_id");
  CREATE INDEX "edtech_blogs_blocks_horizontal_gallery_items_image_4c4c3ac8_idx" ON "edtech_blogs_blocks_horizontal_gallery_items_images" USING btree ("_parent_id");
  CREATE INDEX "edtech_blogs_blocks_equal_height_images_items_imag_300e7a18_idx" ON "edtech_blogs_blocks_equal_height_images_items_images" USING btree ("_parent_id");
  CREATE INDEX "product_blogs_blocks_horizontal_gallery_items_imag_fb56f078_idx" ON "product_blogs_blocks_horizontal_gallery_items_images" USING btree ("_parent_id");
  CREATE INDEX "product_blogs_blocks_equal_height_images_items_ima_e64d1628_idx" ON "product_blogs_blocks_equal_height_images_items_images" USING btree ("_parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "product_projects_related_works" DROP CONSTRAINT "product_projects_related_works_related_work_id_prod_cf7efa93_fk";
  
  ALTER TABLE "edtech_projects_related_works" DROP CONSTRAINT "edtech_projects_related_works_related_work_id_edtec_26ca6e27_fk";
  
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "project_pages_blocks_horizontal_gallery_items_image_3510ed31_fk";
  
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "project_pages_blocks_horizontal_gallery_items_image_e5d58461_fk";
  
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" DROP CONSTRAINT "project_pages_blocks_equal_height_images_items_imag_a9ba9883_fk";
  
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" DROP CONSTRAINT "project_pages_blocks_equal_height_images_items_imag_fac1d24f_fk";
  
  ALTER TABLE "project_pages_blocks_image_with_text_overlay" DROP CONSTRAINT "project_pages_blocks_image_with_text_overlay_image__6cd5cfc7_fk";
  
  ALTER TABLE "uiux_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "uiux_blogs_blocks_horizontal_gallery_items_images_i_58e412c4_fk";
  
  ALTER TABLE "uiux_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "uiux_blogs_blocks_equal_height_images_items_images__6c8a90ac_fk";
  
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_d28f2e76_fk";
  
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_ed0dfdf6_fk";
  
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_image_36bc5f46_fk";
  
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_image_aeeaeb26_fk";
  
  ALTER TABLE "edtech_blogs_blocks_image_with_text_overlay" DROP CONSTRAINT "edtech_blogs_blocks_image_with_text_overlay_image_i_609faa2c_fk";
  
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_image_8d8bf826_fk";
  
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_image_203ce106_fk";
  
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "product_blogs_blocks_equal_height_images_items_imag_d9d7ee56_fk";
  
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "product_blogs_blocks_equal_height_images_items_imag_019024d6_fk";
  
  ALTER TABLE "product_blogs_blocks_image_with_text_overlay" DROP CONSTRAINT "product_blogs_blocks_image_with_text_overlay_image__79dd497c_fk";
  
  ALTER TABLE "all_blogs_blocks_horizontal_gallery_items_images" DROP CONSTRAINT "all_blogs_blocks_horizontal_gallery_items_images_im_73da0fae_fk";
  
  ALTER TABLE "all_blogs_blocks_equal_height_images_items_images" DROP CONSTRAINT "all_blogs_blocks_equal_height_images_items_images_i_1900515e_fk";
  
  DROP INDEX "project_pages_blocks_horizontal_gallery_items_imag_3804c5f9_idx";
  DROP INDEX "project_pages_blocks_equal_height_images_items_ima_a7882727_idx";
  DROP INDEX "uiux_blogs_blocks_equal_height_images_items_images_1bfcdf26_idx";
  DROP INDEX "edtech_blogs_blocks_horizontal_gallery_items_image_4c4c3ac8_idx";
  DROP INDEX "edtech_blogs_blocks_equal_height_images_items_imag_300e7a18_idx";
  DROP INDEX "product_blogs_blocks_horizontal_gallery_items_imag_fb56f078_idx";
  DROP INDEX "product_blogs_blocks_equal_height_images_items_ima_e64d1628_idx";
  ALTER TABLE "product_projects_related_works" ADD CONSTRAINT "product_projects_related_works_related_work_id_product_projects_id_fk" FOREIGN KEY ("related_work_id") REFERENCES "public"."product_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_projects_related_works" ADD CONSTRAINT "edtech_projects_related_works_related_work_id_edtech_projects_id_fk" FOREIGN KEY ("related_work_id") REFERENCES "public"."edtech_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "project_pages_blocks_horizontal_gallery_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "project_pages_blocks_horizontal_gallery_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_horizontal_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" ADD CONSTRAINT "project_pages_blocks_equal_height_images_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_equal_height_images_items_images" ADD CONSTRAINT "project_pages_blocks_equal_height_images_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_equal_height_images_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_image_with_text_overlay" ADD CONSTRAINT "project_pages_blocks_image_with_text_overlay_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "uiux_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "uiux_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "uiux_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "uiux_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "edtech_blogs_blocks_horizontal_gallery_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."edtech_blogs_blocks_horizontal_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "edtech_blogs_blocks_equal_height_images_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."edtech_blogs_blocks_equal_height_images_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "edtech_blogs_blocks_image_with_text_overlay" ADD CONSTRAINT "edtech_blogs_blocks_image_with_text_overlay_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "product_blogs_blocks_horizontal_gallery_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_blogs_blocks_horizontal_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "product_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "product_blogs_blocks_equal_height_images_items_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_blogs_blocks_equal_height_images_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_blogs_blocks_image_with_text_overlay" ADD CONSTRAINT "product_blogs_blocks_image_with_text_overlay_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "all_blogs_blocks_horizontal_gallery_items_images" ADD CONSTRAINT "all_blogs_blocks_horizontal_gallery_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "all_blogs_blocks_equal_height_images_items_images" ADD CONSTRAINT "all_blogs_blocks_equal_height_images_items_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "project_pages_blocks_horizontal_gallery_items_images_parent_id_idx" ON "project_pages_blocks_horizontal_gallery_items_images" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_equal_height_images_items_images_parent_id_idx" ON "project_pages_blocks_equal_height_images_items_images" USING btree ("_parent_id");
  CREATE INDEX "uiux_blogs_blocks_equal_height_images_items_images_parent_id_idx" ON "uiux_blogs_blocks_equal_height_images_items_images" USING btree ("_parent_id");
  CREATE INDEX "edtech_blogs_blocks_horizontal_gallery_items_images_parent_id_idx" ON "edtech_blogs_blocks_horizontal_gallery_items_images" USING btree ("_parent_id");
  CREATE INDEX "edtech_blogs_blocks_equal_height_images_items_images_parent_id_idx" ON "edtech_blogs_blocks_equal_height_images_items_images" USING btree ("_parent_id");
  CREATE INDEX "product_blogs_blocks_horizontal_gallery_items_images_parent_id_idx" ON "product_blogs_blocks_horizontal_gallery_items_images" USING btree ("_parent_id");
  CREATE INDEX "product_blogs_blocks_equal_height_images_items_images_parent_id_idx" ON "product_blogs_blocks_equal_height_images_items_images" USING btree ("_parent_id");`)
}
