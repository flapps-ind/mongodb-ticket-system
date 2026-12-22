const ticketModel = require('../models/ticketModel')

const createTicket = async (req, res) =>{
    console.log("The request body is: ", req.body)
    const {title} = req.body
    if(!title){
        res.status(400)
    }
    const ticket = await ticketModel.createTicket(title)
    res.status(201).json({ticket})
}

const getAllTickets = async (req, res) =>{
    const tickets = await ticketModel.getAllTickets()
    if(tickets){
        res.status(200).json({tickets})
    }else{
        res.status(200).json({message: "No tickets found"})
    }
}

const updateTicket = async(req, res) =>{
    const {id , completed} = req.body
    if(!id || !completed) {
        res.status(400).json({message: "Enter ID and completed info"})
    }
    const updatedTicket = await ticketModel.updateTicket(id) 
    res.status(201).json({updatedTicket})
}

const deleteTicket = async(req, res) =>{
    const { id } = req.body
    if(!id) return res.status(400).json({ message: "Enter ID"})
    const deletedTicket = await ticketModel.deleteTicket(id)
    res.status(200).json({deletedTicket})
}

module.exports = {
    createTicket,
    getAllTickets,
    updateTicket,
    deleteTicket
}

