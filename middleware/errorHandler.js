const errorHandler = (err, req, res, next) => {
    console.log(err)
    let statusCode = 500
    let message = "internal server error"

    if(err.name === 'CastError'){
        statusCode = 400
        message = "invalid ticket id"
    }

    if(err.name === 'ValidationError'){
        statusCode = 400
        message = err.message
    }

    if (err.code === 11000) {
        statusCode = 409
        message = "Duplicate entry"
    }

    res.status(statusCode).json({
        message
    })
}

module.exports = errorHandler