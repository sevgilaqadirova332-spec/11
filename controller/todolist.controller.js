const { read_file, write_file } = require("../manager/manager");
const { v4 } = require("uuid");

const addlist = async (req, res) => {
  try {
    const { todo } = req.body;
    const filedata = read_file("todolist.json");

    filedata.push({
      id: v4(),
      todo,
      user_id: req.user.id
    });

    write_file("todolist.json", filedata);
    res.status(201).json({
      message: "Succesful added!",
    });
 filedata.push({
      id: v4(),
      todo,
      user_id: req.user.id
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const alllist = async (req, res) => {
  try {
    const filedata = read_file("todolist.json");
    res.status(200).json(filedata);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const onetodo = async (req, res) => {
  try {
    const { id } = req.params;

    const filedata = read_file("todolist.json");

    const foundeddata = filedata.find((item) => item.id === id);

    if (!foundeddata) {
      return res.status(404).json({
        message: "todo not found!",
      });
    }

    res.status(200).json(foundeddata);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updatetodo = async (req, res) => {
  try {
    const { todo } = req.body;
    const { id } = req.params;

    const filedata = read_file("todolist.json");
    const foundeddata = filedata.find((item) => item.id === id);

    if (!foundeddata) {
      return res.status(404).json({
        message: "todo not found!",
      });
    }
       if (foundeddata.user_id !== req.user.id) {
      return res.status(403).json({ message: "You cannot update others todo" })
       }

    filedata.forEach((item) => {
      if (item.id === id) {
        item.todo = todo ? todo : item.todo;
       
      }
    });

    write_file("todolist.json", filedata);
    res.status(200).json({
      message: "Succesful update",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deletetodo = async (req, res) => {
  try {
    const { id } = req.params;

    const filedata = read_file("todolist.json");
    const foundeddata = filedata.find((item) => item.id === id);

    if (!foundeddata) {
      return res.status(404).json({
        message: "todo not found!",
      });
    }
     if (foundeddata.user_id !== req.user.id) {
      return res.status(403).json({ message: "You cannot delete others todo" });
    }

    filedata.forEach((item, index) => {
        if(item.id === id){
            filedata.splice(index, 1)
        }
    })

    write_file("todolist.json", filedata)
    res.status(200).json({
        message: "Succesful deleted!"
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addlist,
  alllist,
  onetodo,
  updatetodo,
  deletetodo
};