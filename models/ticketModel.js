const Ticket = require('../schemas/ticketSchema')

const createTicket = async (title)=>{
    return await Ticket.create({ title })
}

const getAllTickets = async() =>{
    return await Ticket.find()
}

const updateTicket = async(id, completed) => {
    return await Ticket.findByIdAndUpdate(
        id,
        { completed },
        { new: true, runValidators: true }
    )
}

const deleteTicket = async(id) => {
    return await Ticket.findByIdAndDelete(id)
}

module.exports = {
    createTicket,
    getAllTickets,
    updateTicket,
    deleteTicket
}