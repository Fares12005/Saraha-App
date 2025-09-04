export function corspath() {
   var whitelist = process.env.WHITELEST.split(',')
  var corsOptions = {
  origin: function (origin, callback) {
    if(!origin){
        return callback(null, true)
    }
    if (whitelist.includes(origin) !== -1) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }


  }
}
return corsOptions
}