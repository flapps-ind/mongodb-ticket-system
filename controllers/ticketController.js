const ticketModel = require('../models/ticketModel')

const createTicket = async (req, res, next) =>{
    try{
        const {title} = req.body
        if(typeof title!== 'string' || !title.trim()){
            return res.status(400).json({
                message: "Title is required"
            })
        }
        const ticket = await ticketModel.createTicket(title.trim())
        res.status(201).json({ticket})
    }catch(err){
        next(err)
    }
}

const getAllTickets = async (req, res, next) =>{
    try{
        const tickets = await ticketModel.getAllTickets()
        res.status(200).json({ tickets })
    }catch(err){
        next(err)
    }
}

const updateTicket = async(req, res, next) => {
    try {
        const { id, completed } = req.body

        if (!id || typeof completed !== 'boolean') {
            return res.status(400).json({
                message: "Enter a valid ID and completed status"
            })
        }

        const updatedTicket = await ticketModel.updateTicket(
            id,
            completed
        )

        if (!updatedTicket) {
            return res.status(404).json({
                message: "Ticket not found"
            })
        }

        res.status(200).json({ updatedTicket })

    } catch(err) {
        next(err)
    }
}

const deleteTicket = async(req, res, next) =>{
    try{
        const { id } = req.body
        if(!id) return res.status(400).json({ message: "Enter ID"})
        const deletedTicket = await ticketModel.deleteTicket(id)
        if(!deletedTicket) return res.status(404).json({message: "Ticket not found"})
        res.status(200).json({deletedTicket})
    }catch(err){
        next(err)
    }
    
}

module.exports = {
    createTicket,
    getAllTickets,
    updateTicket,
    deleteTicket
}

