
    import { useState,useEffect } from "react";


    export default function Home(){

        const [data,setData]=useState(1);
        const [todos, setTodos] = useState([]);


    useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(`https://mimic-server-api.vercel.app/todos?_page=${data}`);
        const json = await response.json();
        console.log(json);
         setTodos(json);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    getData();
  }, [data])






    return(
        <>
        
    <section className=" w-full flex flex-col justify-center items-center bg-slate-900 max-w-[1440px]">
        <div className="w-full max-w-7xl gap-5 min-h-[400px] p-10 flex-wrap  flex ">

  {todos.map(todo => (
        <div key={todo.id} className="bg-gray-700 text-white flex  max-w-sm w-full flex-col  p-3 rounded mb-2 ">
          <h3>ID: {todo.id}</h3>
          <p>UserID: {todo.userId}</p>
          <p>Task: {todo.task}</p>
          <p>Completed: {todo.completed ? "Yes" : "No"}</p>
        </div>
      ))}

  

</div>


<div className="flex  justify-between w-full items-center px-20">


 <div className="flex py-5  ">
<button className="flex bg-slate-700 rounded-lg px-8 text-nowrap py-2 cursor-pointer outline-none transition-all duration-300 ease-in-out active:scale-95 hover:scale-105 justify-center items-center gap-2 " onClick={() => setData(prev => prev - 1)}>
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24"><path fill="currentColor" d="m12 16l1.4-1.4l-1.6-1.6H16v-2h-4.2l1.6-1.6L12 8l-4 4zm0 6q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"/></svg>
    Previous Page
</button>
</div>




    <div className="flex   py-5  ">
<button className=" bg-slate-700 rounded-lg px-5 py-2 cursor-pointer outline-none  text-nowrap transition-all duration-300 ease-in-out active:scale-95 hover:scale-105 flex justify-center items-center gap-2 " onClick={() => setData(prev => prev + 1)}>
  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24"><path fill="currentColor" d="m12.2 13l-.9.9q-.275.275-.275.7t.275.7t.7.275t.7-.275l2.6-2.6q.3-.3.3-.7t-.3-.7l-2.6-2.6q-.275-.275-.7-.275t-.7.275t-.275.7t.275.7l.9.9H9q-.425 0-.712.288T8 12t.288.713T9 13zm-.2 9q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"/></svg>
  
  Next Page
</button>
</div>



</div>






   
        

        




        </section>    



        </>
    );

    }