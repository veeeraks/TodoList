import { useReducer } from 'react'
import { TaskState, initialState, taskReducer } from '../reducers/taskReducer'
import { Task } from '../types/Task'

export type UseTodosResult = TaskState & {
  addTask: (text: string) => void
  deleteTask: (id: number) => void
  toggleTask: (id: number) => void
}

export function useTodos(): UseTodosResult {
  const [taskState, changeTaskState] = useReducer(taskReducer, initialState)

  return {
    tasks: taskState.tasks,

    addTask: (text: string) => {
      const newTask: Task = {
        id: Date.now(),
        text: text,
        completed: 0
      }

      changeTaskState({ type: 'add', task: newTask })
      // Reducer recognizes the add action and creates a new task for the list.
    },

    deleteTask: (id: number) =>
      changeTaskState({ type: 'delete', id: id }),

    toggleTask: (id: number) =>
      changeTaskState({ type: 'toggle', id: id })
  }
}