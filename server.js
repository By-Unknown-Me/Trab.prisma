const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const filmeRoutes = require('./routes/filmeRoutes');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use('/Users', userRoutes);
app.use('/Filmes', filmeRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});