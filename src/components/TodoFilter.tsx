function TodoFilter({setFilter}:any) {
  return (
    <div className="todo-filter">
      <button onClick={() => setFilter('completed')}>Completed</button>
      <button onClick={() => setFilter('all')}>All</button>
      <button onClick={() => setFilter('active')}>Active</button>
    </div>
  );
}

export default TodoFilter;
