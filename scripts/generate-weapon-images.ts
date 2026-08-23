import { GoogleGenAI } from '@google/genai';
import { WEAPONS_DATA } from '../src/data/weapons';
import * as fs from 'fs';
import * as path from 'path';

/**
 * WWII Military Archive - Gemini Image Generation Pipeline
 *
 * Usage:
 *   GEMINI_API_KEY="your-api-key" bun run scripts/generate-weapon-images.ts
 */

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

if (!apiKey) {
  console.log('ℹ️  No GEMINI_API_KEY detected in environment.');
  console.log('ℹ️  The application uses built-in technical blueprint SVG visuals as default.');
  console.log('ℹ️  To generate photorealistic AI imagery for all 18 weapons, run:');
  console.log('    GEMINI_API_KEY=your_key bun run scripts/generate-weapon-images.ts');
  process.exit(0);
}

const ai = new GoogleGenAI({ apiKey });
const outputDir = path.resolve(process.cwd(), 'public/assets/weapons');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function generateAll() {
  console.log(`🚀 Starting Gemini Imagen generation for ${WEAPONS_DATA.length} weapons...`);

  for (let i = 0; i < WEAPONS_DATA.length; i++) {
    const weapon = WEAPONS_DATA[i];
    const targetFile = path.join(outputDir, `${weapon.id}.jpg`);

    if (fs.existsSync(targetFile)) {
      console.log(`[${i + 1}/${WEAPONS_DATA.length}] ⏭️  Skipping ${weapon.name} (already exists)`);
      continue;
    }

    console.log(`[${i + 1}/${WEAPONS_DATA.length}] 🎨 Generating image for: ${weapon.koreanName} (${weapon.name})...`);

    const prompt = weapon.imagePrompt || `Historical documentary photo of WWII weapon: ${weapon.name} (${weapon.country}), military vintage archival photography, realistic lighting.`;

    try {
      // Using Imagen 3 via Google GenAI SDK
      const response = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
      });

      if (response.generatedImages && response.generatedImages.length > 0) {
        const base64Data = response.generatedImages[0].image.imageBytes;
        const buffer = Buffer.from(base64Data, 'base64');
        fs.writeFileSync(targetFile, buffer);
        console.log(`  ✅ Saved to ${targetFile}`);
      } else {
        console.warn(`  ⚠️ No image bytes returned for ${weapon.id}`);
      }
    } catch (err: unknown) {
      console.error(`  ❌ Failed to generate for ${weapon.id}:`, (err as Error).message || err);
    }

    // Delay to prevent hitting rate limits
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  console.log('🎉 Generation pipeline completed!');
}

generateAll().catch(console.error);
