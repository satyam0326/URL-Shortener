const router = require('express').Router();
const shortId = require('shortid');
const urlmodel = require("../models/url.model");

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

router.post('/urlsubmit', async (req, res) => {
    const { userId, longUrl } = req.body;
    try {
        const randomurl = shortId.generate();
        const urlsubmit = new urlmodel({ userId, longUrl, shortUrl: randomurl });
        await urlsubmit.save();
        res.json({ status: true, shortUrl: `${BASE_URL}/${randomurl}` });
    } catch (error) {
        res.json({ status: false, message: "Something went wrong" })
    }
});

router.get('/:url', async (req, res) => {
    const { url } = req.params;
    const urldata = await urlmodel.findOne({ shortUrl: url })
    console.log(urldata);
    if (urldata) {
        res.redirect(urldata.longUrl);
    } else {
        res.json({ status: false, message: "invalid url" });
    }
});

router.post('/getuserurl', async (req, res) => {
    const { userId } = req.body;
    const alluserurl = await urlmodel.find({ userId });
    if (alluserurl) {
        res.json({ status: true, success: alluserurl });
    } else {
        res.json({ status: false, message: "no data found" });
    }
});

router.delete('/deleteurl/:id', async (req, res) => {
    try {
        await urlmodel.findByIdAndDelete(req.params.id);
        res.json({ status: true, message: 'Deleted' });
    } catch (error) {
        res.json({ status: false, message: 'Delete failed' });
    }
});


module.exports = router;