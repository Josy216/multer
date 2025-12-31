// Design your database schemas here

const connection = require("../config/db")

const createTable = async()=>{
  try {
    connection.query(`CREATE TABLE IF NOT EXISTS images (
      id INT AUTO_INCREMENT PRIMARY KEY,
      image_path VARCHAR(255) NOT NULL,
      uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`, (err, results) => {
      if (err) {
        console.error('Error creating images table:', err);
      } else {
        console.log('Images table created or already exists.');
      }
    });
    
  } catch (error) {
    console.error("Error in creating table:", error);
  }
}
createTable();

module.exports = {
  // Export your models here
  createTable

};