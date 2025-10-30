const express = require('express');

const app = express();

detabasse= require('./db')
 
const port =  process.env.PORT || 5000

app.listen(port,()=>
    console.log(  `server is runing ${port}`)
  
);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/longin', (req, res) => {
  res.send('longin succsefuly')
})