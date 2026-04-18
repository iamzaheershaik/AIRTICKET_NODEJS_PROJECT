const express = require('express');
const router = express.Router();
const {InfoController} = require("../../controllers");


//routes of v1

router.get("/info", InfoController.info);

module.exports = router;