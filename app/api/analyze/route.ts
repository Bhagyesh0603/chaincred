import { NextResponse } from 'next/server';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { repoUrl } = await req.json();

    if (!repoUrl) {
      return NextResponse.json({ error: 'Missing repoUrl' }, { status: 400 });
    }

    // Extract owner and repo from URL
    const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!match) {
      return NextResponse.json({ error: 'Invalid GitHub URL' }, { status: 400 });
    }

    const [, owner, repo] = match;

    // Fetch GitHub data
    const [repoDataRes, languagesRes, readmeRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${owner}/${repo}`),
      fetch(`https://api.github.com/repos/${owner}/${repo}/languages`),
      fetch(`https://api.github.com/repos/${owner}/${repo}/readme`)
    ]);

    if (!repoDataRes.ok) {
      return NextResponse.json({ error: 'Failed to fetch repository data' }, { status: 400 });
    }

    const repoData = await repoDataRes.json();
    const languages = await languagesRes.json();
    
    let readmeText = '';
    if (readmeRes.ok) {
      const readmeJson = await readmeRes.json();
      if (readmeJson.content) {
        readmeText = Buffer.from(readmeJson.content, 'base64').toString('utf-8').substring(0, 500);
      }
    }

    // Prepare prompt
    const prompt = `Analyze this GitHub repository and return ONLY valid JSON with no markdown:
{
  "skills": ["up to 6 skill tags detected, e.g. React, REST APIs, PostgreSQL"],
  "scores": { "SkillName": 0-100 },
  "overallScore": 0-100,
  "title": "e.g. Frontend Engineer — Level 2",
  "summary": "1-2 sentences on what this project demonstrates"
}

Repository:
Name: ${repoData.name}
Description: ${repoData.description || 'No description'}
Languages: ${JSON.stringify(languages)}
Topics: ${JSON.stringify(repoData.topics || [])}
README excerpt: ${readmeText}
`;

    // Call Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Up to 6 skill tags detected",
            },
            scores: {
              type: Type.OBJECT,
              additionalProperties: { type: Type.INTEGER },
              description: "Score 0-100 for each skill name",
            },
            overallScore: {
              type: Type.INTEGER,
              description: "Overall score 0-100",
            },
            title: {
              type: Type.STRING,
              description: "Credential title",
            },
            summary: {
              type: Type.STRING,
              description: "1-2 sentences on what this project demonstrates",
            },
          },
          required: ["skills", "scores", "overallScore", "title", "summary"],
        },
      }
    });

    if (!response.text) {
      throw new Error("No text returned from Gemini");
    }

    const result = JSON.parse(response.text);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('Analyze API Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to analyze repository' }, { status: 500 });
  }
}
