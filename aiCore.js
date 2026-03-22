// ════════════════════════════════════════════════════════════════
// UZHAVAN AI — CENTRAL GEMINI CORE (CORRECTED)
// Fixed: Using correct @google/generative-ai package
// ════════════════════════════════════════════════════════════════

'use strict';

const { GoogleGenerativeAI } = require('@google/generative-ai');

if (!process.env.GEMINI_API_KEY) {
  throw new Error('❌ GEMINI_API_KEY not found in environment variables');
}

const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

console.log('✅ Gemini AI initialized with model:', DEFAULT_MODEL);

// ────────────────────────────────────────────────────────────────
// Internal helpers
// ────────────────────────────────────────────────────────────────

function buildParts(prompt, imageBase64, mimeType) {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Prompt must be a non-empty string');
  }

  const parts = [{ text: prompt }];

  if (imageBase64 && mimeType) {
    parts.push({
      inlineData: {
        mimeType,
        data: imageBase64
      }
    });
  }

  return parts;
}

function extractText(result) {
  try {
    // Primary method: response.text()
    if (result?.response?.text) {
      return result.response.text();
    }

    // Fallback: candidates array
    if (result?.response?.candidates?.[0]?.content?.parts) {
      return result.response.candidates[0].content.parts
        .map(part => part.text || '')
        .join('');
    }

    return '';
  } catch (error) {
    console.error('❌ Error extracting text:', error.message);
    return '';
  }
}

// ────────────────────────────────────────────────────────────────
// Normal (non-streaming) generation
// ────────────────────────────────────────────────────────────────

async function generateAI({
  prompt,
  imageBase64 = null,
  mimeType = null,
  model,
  generationConfig = {}
}) {
  const startTime = Date.now();
  
  try {
    const modelName = model || DEFAULT_MODEL;
    
    console.log(`\n🤖 Gemini API Call Started`);
    console.log(`   Model: ${modelName}`);
    console.log(`   Prompt length: ${prompt.length} chars`);
    console.log(`   Has image: ${!!imageBase64}`);
    
    const generativeModel = genAI.getGenerativeModel({
  model: modelName,
  generationConfig: {
    temperature: generationConfig.temperature ?? 0.3,  // Slightly more creative
    topP: generationConfig.topP ?? 0.9,
    topK: generationConfig.topK ?? 40,
    maxOutputTokens: generationConfig.maxOutputTokens ?? 6000,  // ✅ 3x LARGER
  }
});

    const parts = buildParts(prompt, imageBase64, mimeType);
    
    const result = await generativeModel.generateContent({
      contents: [{ role: 'user', parts }]
    });

    const text = extractText(result);
    const elapsed = Date.now() - startTime;

    if (!text || text.trim().length === 0) {
      throw new Error('Empty response from Gemini API');
    }

    console.log(`✅ Gemini Response Received`);
    console.log(`   Response length: ${text.length} chars`);
    console.log(`   Time taken: ${elapsed}ms\n`);

    return text.trim();

  } catch (error) {
    const elapsed = Date.now() - startTime;
    console.error(`\n❌ Gemini API Error (after ${elapsed}ms)`);
    console.error(`   Error: ${error.message}\n`);
    
    // Provide helpful error messages
    if (error.message.includes('API_KEY_INVALID') || error.message.includes('invalid api key')) {
      throw new Error('Invalid Gemini API key. Check your .env file and ensure the key is correct.');
    }
    if (error.message.includes('PERMISSION_DENIED')) {
      throw new Error('Gemini API access denied. Verify your API key has proper permissions.');
    }
    if (error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('quota')) {
      throw new Error('Gemini API quota exceeded. Please try again later or check your quota limits.');
    }
    if (error.message.includes('models/') && error.message.includes('not found')) {
      throw new Error(`Model not found. Try using 'gemini-2.0-flash-exp' or 'gemini-1.5-flash'`);
    }
    
    throw error;
  }
}

// ────────────────────────────────────────────────────────────────
// Streaming generation (SSE)
// ────────────────────────────────────────────────────────────────

async function generateAIStream({
  prompt,
  imageBase64 = null,
  mimeType = null,
  model,
  generationConfig = {},
  onToken
}) {
  if (typeof onToken !== 'function') {
    throw new Error('onToken callback is required for streaming generation');
  }

  const startTime = Date.now();

  try {
    const modelName = model || DEFAULT_MODEL;
    
    console.log(`\n🌊 Gemini Stream Started`);
    console.log(`   Model: ${modelName}`);
    console.log(`   Prompt length: ${prompt.length} chars`);
    
    const generativeModel = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: {
        temperature: generationConfig.temperature ?? 0.2,
        topP: generationConfig.topP ?? 0.8,
        topK: generationConfig.topK ?? 40,
        maxOutputTokens: generationConfig.maxOutputTokens ?? 2048,
      }
    });

    const parts = buildParts(prompt, imageBase64, mimeType);
    
    const result = await generativeModel.generateContentStream({
      contents: [{ role: 'user', parts }]
    });

    let totalChars = 0;
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      if (chunkText) {
        totalChars += chunkText.length;
        onToken(chunkText);
      }
    }

    const elapsed = Date.now() - startTime;
    console.log(`✅ Stream Completed`);
    console.log(`   Total chars: ${totalChars}`);
    console.log(`   Time taken: ${elapsed}ms\n`);

  } catch (error) {
    const elapsed = Date.now() - startTime;
    console.error(`\n❌ Stream Error (after ${elapsed}ms)`);
    console.error(`   Error: ${error.message}\n`);
    
    if (error.message.includes('API_KEY_INVALID') || error.message.includes('invalid api key')) {
      throw new Error('Invalid Gemini API key');
    }
    
    throw error;
  }
}

module.exports = {
  generateAI,
  generateAIStream
};