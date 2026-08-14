import User from "../modals/todo.modal.js";


export const todoCreate = async (req, res) => {

    try {
        const {task, time} = req.body

        const data = {
            task,
            time
            
        }
        const savedUser = await User.create(data)

        res.status(200).json({ message: "data created succesfully", data: savedUser })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })

    }
}


export const Update = async (req, res) => {
    const { id } = req.params
    const { task, time, isCompleted } = req.body;

    try {
      
       const user = await User.findByIdAndUpdate(
      id,
      {
        task,
        time,
        isCompleted,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }


        res.status(200).json({ message: "data Updated succesfully", data: user })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
}



export const GetMyTodo = async (req, res) => {

    try {
          const user = await User.find();
        res.status(200).json({ message: "data fetched succesfully", data: user })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
}

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTodo = await User.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json({
      message: "Todo deleted successfully",
      data: deletedTodo,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};
