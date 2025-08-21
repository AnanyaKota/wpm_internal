/* GET homepage */
const index = (req, res) => {
    res.render('index', { title: 'Ananya Kota' });
};

module.exports = {
    index
};