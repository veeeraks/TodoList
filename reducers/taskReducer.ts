import { act } from "react";
import { Task } from "../types/Task"

export interface TaskState {
    tasks: Task[]
}

export type TaskAction =
    | {type: 'add'; task: Task}
    | {type: 'delete'; id: number}
    | {type: 'toggle'; id: number}

export const initialState: TaskState = {
  tasks: []
}

export function taskReducer (state: TaskState, action: TaskAction): TaskState {
// state = the current task list
// action = the action to execute
// TaskState = the type representing the new state returned by the function
// Reducer takes the old state, makes the wanted change and returns the new state.

    switch (action.type) {
        case 'add':
            return {
                ...state,
                tasks: [...state.tasks, action.task]
                // Iterates through the current state, copies its existing information,
                // and adds action.task as a new task.
            }

        case "delete":
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.id)
                // Filters through all tasks and returns "tasks whose IDs do not match the ID of the task to be deleted".
                // filter() creates a new array without the deleted task.            
            }

        case "toggle":
            return {
                ...state,
                tasks: state.tasks.map(task => 
                    task.id === action.id
                    ? { ...task, completed: task.completed === 1 ? 0 : 1 }
                    : task
                ) 
                // map()-function goes through all tasks. 
                // Checks whether this is the task to change the state of.
                // If the ids match, sets completed to 0 if it is 1, otherwise sets it to 1.
                // If the ids don't match the state of task will stay as it was.
            }
    }
}