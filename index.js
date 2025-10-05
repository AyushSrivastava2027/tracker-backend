const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const trackRoutes = require('./routes/Track');

const app = express();
const PORT = 5000;
const MONGO_URI = 'mongodb+srv://ayushsrivastavacodes_db_user:F75dWtcpxZbrG33K@track.rm3eqfp.mongodb.net/?retryWrites=true&w=majority&appName=Track'; // Change to your MongoDB URI

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use(cors());
app.use('/', trackRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));