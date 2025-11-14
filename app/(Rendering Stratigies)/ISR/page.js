async function getData() {
    const res = await fetch("https://69173d43a7a34288a2800c44.mockapi.io/api/v1/posts", {
   next:{
    revalidate:10,
   }
    });
    if (!res.ok) {
  
      throw new Error('Failed to fetch data');
    }
  
    return res.json();
  }
  

  async function SSR() {
    
    const todos = await getData();
  
    return (
      <div className="grid grid-cols-4">
        {todos.map((todo) => (
          <div key={todo.id}>
            <p>{todo.name}</p>
          </div>
        ))}
      </div>
    );
  }
  
export default SSR;