const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const cartRoutes = require('./routes/cart');

const app = express();
app.use(bodyParser.json());
app.use('/api', authRoutes);
app.use('/api', cartRoutes);


const PORT = 3000;

// Only start listening when this file is run directly. This prevents the server
// from staying open during tests when the app is required by Jest.
if (require.main === module) {
	app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app; // để test được bằng Jest
