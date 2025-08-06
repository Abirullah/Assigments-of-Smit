import express from 'express'
import { DbConnected } from './MongooseConnection.js'
import { config } from 'dotenv'
import { Student } from './MongoseModel.js'
import mongoose from 'mongoose'





const app = express()
app.use(express.json())
config()
DbConnected()
const PORT = process.env.PORT


app.post('/api/students', async (req, res) => {
    const newData = req.body;

    if (!newData || (Array.isArray(newData) && newData.length === 0) || (Object.keys(newData).length === 0 && !Array.isArray(newData))) {
        return res.status(400).json({ error: 'Please enter data to be added.' });
    }

    try {
        const AllData = await Student.insertMany(newData);
        res.status(201).json(AllData , {message : "add succefully"});
    } catch (error) {
        console.error('Error inserting data:', error);
        res.status(500).json({ error: 'Failed to insert data.' });
    }
});


app.get('/api/Students', async (req , res )=>{
    const AllStudent = await Student.find({})
    res.json(AllStudent)
})
app.get('/api/students/:id', async (req, res) => {
  const { id } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid student ID' });
    }

    const objectId = new mongoose.Types.ObjectId(id);
    const DesireStudent = await Student.findById(objectId);

    if (!DesireStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json(DesireStudent);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid student ID format.' });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true } 
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found.' });
    }

    return res.status(200).json({
      message: 'Student updated successfully.',
      updatedStudent: updatedStudent,

    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  const { id } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Please enter a valid ID number." });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found." });
    }

    return res.status(200).json({
      message: "Student deleted successfully.",
      student: deletedStudent
    });

  } catch (error) {
    console.error("Error deleting student:", error); 
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

app.listen(PORT , ()=>{
    console.log("server run sucessfully");
    
})
