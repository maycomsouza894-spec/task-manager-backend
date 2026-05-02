let tasks = [];

exports.getAllTasks = (req, res) => {
    res.json(tasks);
};

exports.createTask = (req, res) => {
    const { title, description } = req.body;

    const newTask = {
        id: Date.now(),
        title,
        description,
        done: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
    const { id } = req.params;

    const task = tasks.find(task => task.id == id);

    if (!task) {
        return res.status(404).json({ message: "Tarefa não encontrada" });
    }

    task.done = true;

    res.json(task);
};

exports.deleteTask = (req, res) => {
    const { id } = req.params;

    tasks = tasks.filter(task => task.id != id);

    res.json({ message: "Tarefa removida com sucesso" });
};