const Ticket = require('../schemas/ticketSchema')

const createTicket = async (title)=>{
    try{
        const ticket = await Ticket.create({
            title
        })
        return ticket
    }catch(err){
        throw err
    }
}

const getAllTickets = async() =>{
    try{
        return await Ticket.find()
    } catch(err){
        throw err
    }
}

const updateTicket = async(id) => {
    try{
        const updatedTicket = await Ticket.findByIdAndUpdate(
            id, 
            { completed: true },
            { new: true }

        )
        return updatedTicket
    } catch(err){
        throw err
    }
}

const deleteTicket = async(id) => {
    try{
        const deletedTicket = await Ticket.findByIdAndDelete(id)
        return deletedTicket
    } catch(err){
        throw err
    }
}

module.exports = {
    createTicket,
    getAllTickets,
    updateTicket,
    deleteTicket
}