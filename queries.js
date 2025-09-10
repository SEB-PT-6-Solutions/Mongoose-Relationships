const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const Todo = require('./models/todo.js');
const User  = require('./models/user.js');


const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
  await runQueries();

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');
  process.exit();
};

connect();

/*----------------------------- Query Functions -----------------------------*/

const createTodo = async () => {
  const todoData = {
    text: 'learn React',
    isComplete: false,
  };
  const todo = await Todo.create(todoData);
  console.log('New todo:', todo);
};

const findTodos = async () => {
  const todos = await Todo.find({}).populate("assignee");
  console.log("All todos:", todos);
};

const createSubtask = async () => {
  const todoId = "68c19af3a2f7203ad094bc90";
  const todo = await Todo.findById(todoId);

  const subtaskData = {
    text: "Fall asleep",
    isComplete: true,
  };

  // Push the new sub-task data into the subtasks array on the todo:
  const subtask = todo.subtasks.push(subtaskData);
  // Save the parent document:
  await todo.save();
  console.log("Modified todo:", todo);
};

const findSubtask = async () => {
  const todoId = '68c19af3a2f7203ad094bc90';
  const subtaskId = '68c1abeba0429c1618f1866e'; 

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  console.log('Subdocument:', subtask);
};

const removeSubtask = async () => {
  const todoId = '68c19af3a2f7203ad094bc90';
  const subtaskId = '68c1abeba0429c1618f1866e';

  const todo = await Todo.findById(todoId);
  todo.subtasks.pull(subtaskId);
  await todo.save();

  console.log('Updated document:', todo);
};

const updateSubtask = async () => {
  const todoId = '68c19af3a2f7203ad094bc90';
  const subtaskId = '68c1abf3e31f801a34a14cee';

  const todo = await Todo.findById(todoId);
  const subtask = todo.subtasks.id(subtaskId);

  subtask.text = "Waking up";
  await todo.save();

  console.log('Updated document:', todo);
};

const findParentAndRemoveSubtask = async () => {
  const foundTodo = await Todo.findOne({
    'subtasks.text': 'Waking up'
  });
  
  const foundSubtask = foundTodo.subtasks.find((subtask) => {
    return subtask.text === 'Waking up'
  });
  console.log(foundTodo.subtasks)
  console.log(foundSubtask)
  foundSubtask.deleteOne();

  await foundTodo.save();
  console.log('Updated todo:', foundTodo);
};


const createUser = async () => {
  const userData = {
    name: "Alex",
    email: "alex@mail.com",
  };
  const user = await User.create(userData);
  console.log("New user:", user);
};

const assignTodo = async () => {
  const todoId = '68c19af3a2f7203ad094bc90';
  const userId = '68c1b258cf5f51ed7b44e749';

  const updatedTodo = await Todo.findByIdAndUpdate(
    todoId,
    { assignee: userId },
    { new: true }
  );

  console.log('Updated document:', updatedTodo);
};



/*------------------------------- Run Queries -------------------------------*/

const runQueries = async () => {
  console.log('Queries running.');
//   await createTodo();
    await findTodos();
    // await createSubtask();
    // await findSubtask();
    // await removeSubtask();
    // await updateSubtask();
    // await findParentAndRemoveSubtask();
    // await createUser();
    // await assignTodo();
};
