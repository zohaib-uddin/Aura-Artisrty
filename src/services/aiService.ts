import { GoogleGenAI } from '@google/genai';
import { Palette, GenerativeAlgorithmParams } from '../types';

let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : '');
    if (apiKey) {
      aiClient = new GoogleGenAI({ apiKey });
    }
  }
  return aiClient;
}

export interface AIPaletteResponse {
  name: string;
  colors: string[];
  description: string;
  tags: string[];
}

export async function generateAIPalette(prompt: string): Promise<AIPaletteResponse> {
  const ai = getAIClient();
  
  if (!ai) {
    // Fallback if API key is not present
    return {
      name: `Aura ${prompt.slice(0, 15)}`,
      colors: ['#0f172a', '#6366f1', '#a855f7', '#ec4899', '#38bdf8'],
      description: `Generative color palette synthesized for concept: "${prompt}".`,
      tags: ['AI Generated', 'Aura', 'Synthetic'],
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert master colorist and design system architect.
Generate a cohesive 5-color palette for the prompt: "${prompt}".
Respond ONLY with a valid JSON object matching this schema:
{
  "name": "Creative Palette Name",
  "colors": ["#HEX1", "#HEX2", "#HEX3", "#HEX4", "#HEX5"],
  "description": "Short 1-sentence artistic concept.",
  "tags": ["tag1", "tag2", "tag3"]
}`,
    });

    const text = response.text || '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        name: parsed.name || 'AI Spectrum',
        colors: Array.isArray(parsed.colors) && parsed.colors.length === 5 ? parsed.colors : ['#0f172a', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4'],
        description: parsed.description || 'AI Synthesized Color Harmony.',
        tags: parsed.tags || ['AI Generated'],
      };
    }
  } catch (err) {
    console.error('Gemini Palette Generation Error:', err);
  }

  return {
    name: 'Nebula Sunrise',
    colors: ['#0b0f19', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'],
    description: `Aura palette generated for: ${prompt}`,
    tags: ['AI-Prompted', 'Aura'],
  };
}

export async function generateAIArtworkConcept(prompt: string): Promise<{
  title: string;
  description: string;
  recommendedBrush: string;
  suggestedPalette: string[];
}> {
  const ai = getAIClient();

  if (!ai) {
    return {
      title: `Ethereal ${prompt.slice(0, 15)}`,
      description: `Procedural digital art piece inspired by ${prompt}.`,
      recommendedBrush: 'aura-flow',
      suggestedPalette: ['#0f172a', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4'],
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a digital art curator. Create a concept for an artwork inspired by "${prompt}".
Respond ONLY with JSON:
{
  "title": "Evocative Title",
  "description": "Artistic rationale in 2 sentences.",
  "recommendedBrush": "aura-flow" | "geometric-prism" | "celestial-stardust" | "calligraphic-ink" | "fluid-marble" | "kaleidoscope-symmetry",
  "suggestedPalette": ["#HEX1", "#HEX2", "#HEX3", "#HEX4", "#HEX5"]
}`,
    });

    const text = response.text || '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (err) {
    console.error('Gemini Artwork Concept Error:', err);
  }

  return {
    title: 'Aura Quantum Field',
    description: 'Dynamic particle field intersecting harmonic spectral energy.',
    recommendedBrush: 'aura-flow',
    suggestedPalette: ['#0f172a', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4'],
  };
}
