# React
First we have the server.js as the main file for express server

we import the routes from router folder and assign them to a url using app.use().

in the route.js files in the router folder, we further elaborate things like post, get, patch, delete requests but

we donot write any functions rather the functions are imported from the controller file in the controllers folder

In the controller.js files we essentially write async functions and make use of the (req,res,next,error). The req and res are used in every function but the next and error are used depending on the situation.

Also in the controller.js file the functions have try and catch usage

WE use various middlewares in the server.js file like for json we use `app.use(express.json)`

For the request testing we use the insomnia software, which is just like postman.

we also create error handling middlewares in the libs/middleware.js



# ReactJS
