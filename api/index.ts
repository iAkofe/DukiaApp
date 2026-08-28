import express from 'express';
import cors from 'cors';
import { mockProperties } from '../src/data/mockData';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Get all properties
app.get('/api/properties', (req, res) => {
  res.json(mockProperties);
});

// Get property by id
app.get('/api/properties/:id', (req, res) => {
  const property = mockProperties.find(p => p.id === parseInt(req.params.id));
  if (!property) {
    res.status(404).json({ error: 'Property not found' });
  } else {
    res.json(property);
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
