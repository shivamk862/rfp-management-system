const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const mongoose = require('mongoose');
const rfpRoutes = require('./routes/rfp.routes');
const vendorRoutes = require('./routes/vendor.routes');
const proposalRoutes = require('./routes/proposal.routes');
const emailRoutes = require('./routes/email.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect(process.env.DATABASE_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/rfp', rfpRoutes);
app.use('/api/vendor', vendorRoutes);
app.use('/api/proposals', proposalRoutes);
app.use('/api/email', emailRoutes);

app.get('/', (req, res) => {
  res.send('AI-Powered RFP Management System API');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
