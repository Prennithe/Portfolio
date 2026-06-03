const router = require('express').Router();

const {
  createContactMessage,
  getContactMessages
} = require('../controllers/contactController');

router.post('/', createContactMessage);
router.get('/', getContactMessages);

module.exports = router;

