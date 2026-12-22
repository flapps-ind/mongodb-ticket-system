const express = require('express')
const ticketController = require('../controllers/ticketController')

const router = express.Router()

router.get('/', ticketController.getAllTickets)

router.post('/', ticketController.createTicket)

router.patch('/', ticketController.updateTicket)

router.delete('/', ticketController.deleteTicket)

module.exports = router