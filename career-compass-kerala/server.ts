import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Lazy-initialize Google Gen AI securely to prevent crashes on startup if the API key is missing.
let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required but is missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Clean markdown code blocks and whitespace from LLM JSON responses.
function cleanJsonString(str: string): string {
  let cleaned = str.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.substring(7);
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.substring(3);
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  return cleaned.trim();
}

// Configure JSON body parsing
app.use(express.json());

// 1. AI Quiz Evaluation Endpoint
app.post("/api/ai/quiz-evaluation", async (req, res) => {
  try {
    const { profile, scores, recommendedStream } = req.body;

    if (!profile || !scores || !recommendedStream) {
      return res.status(400).json({ error: "Missing required profile, scores, or recommendedStream." });
    }

    const interestsStr = profile.interests && profile.interests.length > 0 
      ? profile.interests.join(", ") 
      : "General Academic Development";

    const prompt = `You are Kerala's leading high school career counsellor.
    Analyze the following student profile and aptitude quiz scores to provide a deeply personalized, highly engaging higher education and career roadmap.

    Student Profile:
    - Name: ${profile.name || "Student"}
    - Age: ${profile.age || "17"}
    - Current Grade/Class: ${profile.currentClass || "Plus One / Plus Two"}
    - Location (District in Kerala): ${profile.district || "Kerala"}
    - Stated Interests: ${interestsStr}

    Aptitude Quiz Scores (accumulated weights):
    - Science: ${scores.Science || 0}
    - Arts: ${scores.Arts || 0}
    - Commerce: ${scores.Commerce || 0}
    - Vocational: ${scores.Vocational || 0}

    Mathematical Recommendation: ${recommendedStream}

    Please generate a personalized analysis, a custom Kerala academic roadmap, high-demand careers, specific local courses in Kerala (focus on government/private colleges or entrance exams like KEAM, LBS, CAT), and practical advice. Use language that is warm, motivating, and specific to the Kerala context (e.g., DHSE Kerala boards, state universities like MG University, Kerala University, Calicut University, KTU, etc.).`;

    const response = await getAI().models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            analysis: { 
              type: "string", 
              description: "Engaging 2-3 paragraph personalized career counseling assessment of their scores and interests." 
            },
            keralaRoadmap: { 
              type: "string", 
              description: "A step-by-step higher education pathway inside Kerala (e.g., Plus Two stream choice, specific Bachelor/Diploma options, competitive entrance examinations like KEAM, LBS, CUSAT CAT, KAS, etc.)." 
            },
            hotCareers: {
              type: "array",
              items: { type: "string" },
              description: "3-4 emerging high-paying career pathways ideal for this student profile."
            },
            localCourses: {
              type: "array",
              items: { type: "string" },
              description: "2-3 popular courses or degree options in Kerala institutes matching their interests and district."
            },
            tips: {
              type: "array",
              items: { type: "string" },
              description: "3-4 actionable skill-development tips they should start during school."
            }
          },
          required: ["analysis", "keralaRoadmap", "hotCareers", "localCourses", "tips"]
        }
      }
    });

    const jsonText = response.text ? cleanJsonString(response.text) : "{}";
    const evaluationData = JSON.parse(jsonText);
    res.json(evaluationData);
  } catch (error: any) {
    console.error("Error in /api/ai/quiz-evaluation:", error);
    res.status(500).json({ error: error.message || "Internal server error during AI evaluation." });
  }
});

// 2. AI Adaptive Quiz Questions Generator Endpoint
app.post("/api/ai/quiz-questions", async (req, res) => {
  try {
    const { interests, district, currentClass } = req.body;

    const interestsStr = interests && interests.length > 0 
      ? interests.join(", ") 
      : "general logic and reasoning";

    const prompt = `Create a custom 3-question career aptitude quiz specifically customized for a high school student in Kerala who is in grade "${currentClass || "Plus One"}" and is interested in "${interestsStr}".
    
    Each question must represent a highly creative real-life dilemma or practical scenario.
    For each question, provide 4 unique choices (A, B, C, D).
    Assign points/weights to each choice reflecting the 4 core streams in Kerala:
    1. "Science" (analytic, engineering, medical)
    2. "Arts" (creative, social sciences, humanities, law)
    3. "Commerce" (business, management, accountancy)
    4. "Vocational" (practical, technical skills, hospitality, hands-on trades)

    Return a clean JSON array containing exactly 3 custom question objects. Each object must strictly match the response schema.`;

    const response = await getAI().models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "integer", description: "A sequential identifier starting from 11 (to append to the default 10 questions)" },
              text: { type: "string", description: "The scenario/question text, mentioning Kerala elements or practical daily choices." },
              choices: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    text: { type: "string", description: "Option text" },
                    weights: {
                      type: "object",
                      properties: {
                        Science: { type: "integer", description: "Weight for Science stream (0 to 5)" },
                        Arts: { type: "integer", description: "Weight for Arts stream (0 to 5)" },
                        Commerce: { type: "integer", description: "Weight for Commerce stream (0 to 5)" },
                        Vocational: { type: "integer", description: "Weight for Vocational stream (0 to 5)" }
                      },
                      required: ["Science", "Arts", "Commerce", "Vocational"]
                    }
                  },
                  required: ["text", "weights"]
                }
              }
            },
            required: ["id", "text", "choices"]
          }
        }
      }
    });

    const jsonText = response.text ? cleanJsonString(response.text) : "[]";
    const questionsData = JSON.parse(jsonText);
    res.json(questionsData);
  } catch (error: any) {
    console.error("Error in /api/ai/quiz-questions:", error);
    res.status(500).json({ error: error.message || "Internal server error during question generation." });
  }
});

// 3. AI General Chat Coach Endpoint
app.post("/api/ai/general-chat", async (req, res) => {
  try {
    const { message, history, profile } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const interestsStr = profile?.interests && profile.interests.length > 0 
      ? profile.interests.join(", ") 
      : "General Development";

    const systemInstruction = `You are "Compass AI", Kerala's premier interactive higher education and career mentor.
    The current student's name is ${profile?.name || "Student"}, aged ${profile?.age || "N/A"}, in class "${profile?.currentClass || "N/A"}" from ${profile?.district || "Kerala"}.
    Stated interests: ${interestsStr}.
    Your goal is to answer their career, college, course, scholarship, or study questions with extreme warmth and helpfulness.
    You MUST support BOTH English and Malayalam. If the student writes in Malayalam or asks for Malayalam, respond in Malayalam.
    If they ask about careers, colleges, scholarships, or competitive exams in Kerala (like KEAM, LBS, CAPS, K-DISC, ASAP, LBS, Poly allotments), provide highly specific, accurate local details. Keep responses structured, concise, and professional.`;

    const contents = [];
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }]
        });
      });
    }
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await getAI().models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in /api/ai/general-chat:", error);
    res.status(500).json({ error: error.message || "Internal server error during chat processing." });
  }
});

// 4. AI Career Discovery Wizard Endpoint
app.post("/api/ai/discovery-wizard", async (req, res) => {
  try {
    const { wizardData } = req.body;

    if (!wizardData) {
      return res.status(400).json({ error: "Missing wizardData form values." });
    }

    const prompt = `You are "Compass AI Discovery Wizard".
    Generate a comprehensive, tailored higher-education discovery report for a student based on these inputs:
    - Current Class: ${wizardData.currentClass}
    - Interests: ${wizardData.interests}
    - Favorite Subjects: ${wizardData.subjects}
    - Custom Skills: ${wizardData.skills}
    - Budget Range (Fees): ${wizardData.budget}
    - Preferred District(s): ${wizardData.district}
    - Hostel Required: ${wizardData.hostel ? 'Yes' : 'No'}
    - Institution Type Preference: ${wizardData.prefType || 'Government / Aided'}

    Provide a highly realistic matched assessment containing:
    1. Best Stream (Arts, Science, Commerce, or Vocational) with reasons.
    2. Top 3 matched Degree/Diploma course suggestions.
    3. Top 3 matched career roles with expected salary.
    4. Top 3 colleges/universities in Kerala that match their district and budget.
    5. 2 suitable scholarship suggestions.
    6. A custom step-by-step sequential timeline roadmap (e.g., School -> Entrance Exam -> Degree/Polytechnic -> Internship -> Career).

    Return ONLY a JSON object matching the requested schema.`;

    const response = await getAI().models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            bestStream: { type: "string", description: "Stream name (e.g. Science) and a brief justification." },
            courses: {
              type: "array",
              items: { type: "string" },
              description: "List of 3 customized degree or diploma courses in Kerala."
            },
            careers: {
              type: "array",
              items: { type: "string" },
              description: "List of 3 specific careers with salary expectation (e.g. 'Software Engineer in Infopark Kochi (INR 4L - 12L/yr)')."
            },
            colleges: {
              type: "array",
              items: { type: "string" },
              description: "List of 3 real, matching Kerala colleges/universities (e.g. College of Engineering Trivandrum, MG University)."
            },
            scholarships: {
              type: "array",
              items: { type: "string" },
              description: "List of 2 relevant scholarship schemes in Kerala they may qualify for."
            },
            roadmap: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  phase: { type: "string", description: "Phase title (e.g., Phase 1: Plus Two)" },
                  milestone: { type: "string", description: "Action step (e.g., Take KEAM Entrance Exam)" },
                  description: { type: "string", description: "Detailed strategy or advice." }
                },
                required: ["phase", "milestone", "description"]
              },
              description: "Step-by-step timeline milestone points."
            }
          },
          required: ["bestStream", "courses", "careers", "colleges", "scholarships", "roadmap"]
        }
      }
    });

    const jsonText = response.text ? cleanJsonString(response.text) : "{}";
    res.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error("Error in /api/ai/discovery-wizard:", error);
    res.status(500).json({ error: error.message || "Internal server error during career discovery." });
  }
});

// 5. AI Scholarship Checker Endpoint
app.post("/api/ai/scholarship-check", async (req, res) => {
  try {
    const { income, marks, category, district } = req.body;

    const prompt = `You are a Kerala government scholarship coordinator.
    Find all matching scholarship and financial aid opportunities for a student with:
    - Annual Family Income: INR ${income || 'N/A'}
    - Academic Marks: ${marks || 'N/A'}%
    - Category: ${category || 'General'}
    - Home District: ${district || 'Kerala'}

    Recommend real, active state-level or national scholarships available to Kerala students (such as State Merit Scholarship, Post Matric Scholarship, Central Sector Scheme, CH Muhammed Koya Scholarship for girls, Single Girl Child, etc.).
    For each, state why they are eligible, maximum annual grant amount, and the online application website.`;

    const response = await getAI().models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            eligibilityScore: { type: "string", description: "Brief overview of their general eligibility chance (e.g. High, Medium, Low)." },
            matchedScholarships: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string", description: "Scholarship name (e.g. 'C.H. Muhammed Koya Scholarship')" },
                  benefit: { type: "string", description: "Annual financial aid amount (e.g. 'INR 10,000 per year')" },
                  eligibilityReason: { type: "string", description: "Why the student matches (e.g. 'Family income < 8 lakhs and marks > 50%')" },
                  website: { type: "string", description: "Official portal url (e.g. 'dcescholarship.kerala.gov.in')" }
                },
                required: ["name", "benefit", "eligibilityReason", "website"]
              }
            }
          },
          required: ["eligibilityScore", "matchedScholarships"]
        }
      }
    });

    const jsonText = response.text ? cleanJsonString(response.text) : "{}";
    res.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error("Error in /api/ai/scholarship-check:", error);
    res.status(500).json({ error: error.message || "Internal server error in scholarship checker." });
  }
});

// 6. AI Class 12 Career Planner Endpoint
app.post("/api/ai/class12-career-planner", async (req, res) => {
  try {
    const { stream, subjects, careerType, district, budget, hostel, goals } = req.body;

    const prompt = `You are Kerala's leading academic counselor specializing in Plus Two and Class 12 transitions.
    Develop a highly detailed, personalized Career Plan for a student with the following inputs:
    - Completed Stream: ${stream || "Not specified"}
    - Favorite Subjects: ${subjects || "General interests"}
    - Career Orientation: ${careerType || "Open to any (Govt/Private/Business)"}
    - Preferred District: ${district || "Any district in Kerala"}
    - Budget Level: ${budget || "Moderate"}
    - Hostel Required: ${hostel ? "Yes" : "No"}
    - Long-term Career Goals: ${goals || "Achieve sustainable professional success"}

    Provide a realistic matching plan in the requested JSON structure. Include specific Kerala entrance exams (e.g. KEAM, LBS allied courses, NEET, CUET, CLAT), local scholarship schemes, real colleges in Kerala, and a custom step-by-step roadmap. Respond with authentic academic options and actionable counseling advice.`;

    const response = await getAI().models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            bestDegrees: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string", description: "Degree name, e.g. B.Tech Computer Science, B.Sc Nursing" },
                  reason: { type: "string", description: "Why this matches their subjects and goals" },
                  duration: { type: "string", description: "e.g. 3 Years, 4 Years" },
                  scope: { type: "string", description: "Future career scope and prospects in Kerala and beyond" }
                },
                required: ["name", "reason", "duration", "scope"]
              }
            },
            topColleges: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string", description: "College/University name, e.g. College of Engineering Trivandrum, Sacred Heart College Thevara" },
                  type: { type: "string", description: "Government, Aided, or Private" },
                  suitability: { type: "string", description: "Why this is suitable given budget, district and hostel requirements" },
                  contactInfo: { type: "string", description: "General contact or website guidance" }
                },
                required: ["name", "type", "suitability", "contactInfo"]
              }
            },
            scholarships: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string", description: "Scholarship name" },
                  benefit: { type: "string", description: "Financial support amount" },
                  eligibility: { type: "string", description: "Brief eligibility criteria" }
                },
                required: ["name", "benefit", "eligibility"]
              }
            },
            entranceExams: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string", description: "Entrance exam name, e.g. KEAM, NEET, CUET" },
                  purpose: { type: "string", description: "What courses this exam opens up" },
                  keyDateInfo: { type: "string", description: "General application timeline info" }
                },
                required: ["name", "purpose", "keyDateInfo"]
              }
            },
            careerRoadmap: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  stepNum: { type: "integer", description: "Step number (1, 2, 3...)" },
                  title: { type: "string", description: "Milestone title" },
                  description: { type: "string", description: "Step-by-step specific advice" }
                },
                required: ["stepNum", "title", "description"]
              }
            },
            skillsToDevelop: {
              type: "array",
              items: { type: "string" },
              description: "3-4 key technical, soft or academic skills to develop during college."
            }
          },
          required: ["bestDegrees", "topColleges", "scholarships", "entranceExams", "careerRoadmap", "skillsToDevelop"]
        }
      }
    });

    const jsonText = response.text ? cleanJsonString(response.text) : "{}";
    res.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error("Error in /api/ai/class12-career-planner:", error);
    res.status(500).json({ error: error.message || "Internal server error in Class 12 Career Planner." });
  }
});

// Start Node server & Mount Vite development server if not in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started on http://0.0.0.0:${PORT}`);
  });
}

startServer();
