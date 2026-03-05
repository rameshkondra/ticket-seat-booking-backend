import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv'

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;

const rows = ['A','B','C','D','E'];
const columns = 8;

let seats = [];

rows.forEach((row)=>{

    for(let i=1;i<=columns;i++){
        seats.push({
            id:`${row}${i}`,
            booked:false
        })
    }

})


app.get('/seats',(req,res)=>{

    res.send(seats);

})

app.post('/book',(req,res)=>{
    const {selectedSeats} = req.body;


    for(let seatId of selectedSeats) {
       const seat = seats.find((s)=>s.id === seatId) ;
       
       if(!seat || seat.booked) {
        return res.status(400).json({message:` seat ${selectedSeats} already booked`})
       }
    }

    selectedSeats.forEach((seatId)=>{
        const seat = seats.find((s)=> s.id === seatId);
        seat.booked = true;

       

    })
     res.json({message:`seat ${selectedSeats} booked successfully`})

})


app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
})
