const {Router} = require("express")
const { addlist, alllist, onetodo, updatetodo, deletetodo } = require("../controller/todolist.controller")
const {authorization } = require("../middleware/authorization")

const productrouter = Router()

productrouter.post("/add_todolist",authorization, addlist)
productrouter.get("/all_todolist", alllist)
productrouter.get("/one_todolist/:id", onetodo)
productrouter.put("/update_todolist/:id",authorization, updatetodo)
productrouter.delete("/delete_todolist/:id",authorization , deletetodo)

module.exports = productrouter