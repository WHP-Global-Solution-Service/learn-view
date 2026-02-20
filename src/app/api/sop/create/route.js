import { prisma } from "@/lib/prisma";
import { writeFile } from "fs/promises";

export async function POST(req) {
  try {
    const form = await req.formData();

    const title = form.get("title");
    const description = form.get("description");
    const mainImage = form.get("mainImage");

    // ==== Save Main Image ====
    let mainImageData = [];

    if (mainImage && typeof mainImage !== "string") {
      const buffer = Buffer.from(await mainImage.arrayBuffer());
      const filename = `sop-${Date.now()}-${mainImage.name}`;
      await writeFile(`public/uploads/${filename}`, buffer);

      mainImageData.push({
        url: `/uploads/${filename}`,
        fileName: filename,
      });
    }

    // ==== Steps ====
    const steps = [];
    let i = 0;

    while (form.get(`steps[${i}][name]`)) {
      const name = form.get(`steps[${i}][name]`);
      const desc = form.get(`steps[${i}][description]`);
      const file = form.get(`steps[${i}][file]`);

      let files = [];

      if (file && typeof file !== "string") {
        const buffer = Buffer.from(await file.arrayBuffer());
        const filename = `sop-step-${Date.now()}-${file.name}`;
        await writeFile(`public/uploads/${filename}`, buffer);

        files.push({
          url: `/uploads/${filename}`,
          fileName: filename,
        });
      }

      steps.push({
        name,
        description: desc,
        files,
      });

      i++;
    }

    // ==== Save Database ====
    const created = await prisma.content.create({
      data: {
        title,
        description,
        mainImages: { create: mainImageData },
        steps: {
          create: steps.map((s) => ({
            name: s.name,
            description: s.description,
            files: { create: s.files },
          })),
        },
      },
    });

    return Response.json({ success: true, data: created });
  } catch (error) {
    console.error(error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
