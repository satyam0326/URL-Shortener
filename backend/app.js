const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('./config/db');
const userRouter = require('./routes/user.router');
const urlrouter = require('./routes/url.router');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '50Mb' }));
app.use(bodyParser.urlencoded({ limit: '50Mb', extended: true }));

app.use('/', userRouter);
app.use('/', urlrouter);

module.exports = app;
