import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Endpoint for Plant Analysis
  // Note: Actual Gemini call should happen in the frontend per guidelines,
  // but we provide this endpoint as requested for "rule-based or placeholder logic"
  // and handle custom logic here.
  app.post('/api/analyze', (req, res) => {
    const { plant, issue } = req.body;

    if (!plant || !issue) {
      return res.status(400).json({ error: 'Plant name and issue are required.' });
    }

    // Rule-based fallback logic (if frontend doesn't use AI or needs a structured response)
    const normalizedPlant = plant.toLowerCase();
    const normalizedIssue = issue.toLowerCase();

    // Simple rule-based logic for common plants
    if (normalizedPlant.includes('tomato') && (normalizedIssue.includes('spot') || normalizedIssue.includes('yellow'))) {
      return res.json({
        disease: 'Early Blight (Alternaria solani)',
        description: 'A common fungal disease that affects tomatoes, starting as small, dark spots on older leaves.',
        symptoms: ['Target-like spots on leaves', 'Yellowing foliage', 'Stem lesions'],
        causes: 'Warm, humid weather and wet foliage.',
        prevention: 'Rotate crops, improve airflow, and avoid overhead watering.',
        treatment: 'Apply copper-based fungicides and prune infected leaves.'
      });
    }

    if (normalizedPlant.includes('rose') && normalizedIssue.includes('black')) {
      return res.json({
        disease: 'Black Spot',
        description: 'A serious fungal disease that causes black spots on rose leaves, leading to leaf drop.',
        symptoms: ['Circular black spots with fringed edges', 'Leaves turning yellow', 'Early defoliation'],
        causes: 'Diplocarpon rosae fungus spreading in wet conditions.',
        prevention: 'Plant resistant varieties, keep leaves dry, and clear fallen debris.',
        treatment: 'Remove infected leaves and use organic neem oil or fungicides.'
      });
    }

    // Default "helpful guidance" for unknown cases
    res.json({
      disease: 'Unknown Plant Condition',
      description: 'The symptoms provided do not match our standard database for this plant.',
      symptoms: ['Various irregularities'],
      causes: 'Could be environmental stress, nutrient deficiency, or a rare pathogen.',
      prevention: 'Maintain consistent watering and soil health.',
      treatment: 'Consult a local nursery or use the AI Analysis feature for more specific details.'
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
