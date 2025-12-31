const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
dotenv.config();
const path = require('path');
const connection = require('./config/db');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.send('Welcome to the Multer File Upload API');
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '_' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);

    cb(null, uniqueSuffix);
  },
});

const upload = multer({ storage: storage });

app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }
  console.log(req.file);
  const imagePath = '/uploads/' + req.file.filename;
  const sql = 'INSERT INTO images (image_path) VALUES (?)';
  connection.query(sql, [imagePath], (err, result) => {
    if (err) {
      console.error('Error inserting image path into database:', err);
      return res.status(500).send('Server error');
    } 
    res.status(200).json({ message: 'File uploaded successfully', imagePath, id: result.insertId });
  });
});

app.get('/images', (req, res) => {
  connection.query('SELECT * FROM images', (err, results) => {
    if (err) {
      console.error('Error fetching images from database:', err);
      return res.status(500).send('Server error');
    }
    res.status(200).json(results);
  });
});




app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});