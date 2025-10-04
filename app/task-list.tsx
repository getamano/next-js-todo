import { todos } from "@/app/todos";

import { Todo } from "@/app/todos";

export default function TaskList() {
  return (
    <>
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>complete?</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo: Todo) => (
            <tr key={todo.id}>
              <td>{todo.id}</td>
              <td>{todo.name}</td>
              <td>
                {todo.completed ? (
                  <div className="text-white bg-green-700 hover:bg-green-800 px-2 rounded-full m-1">
                    Yes
                  </div>
                ) : (
                  <div className="text-white bg-red-700 hover:bg-red-800 px-2 rounded-full m-1">
                    No
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
