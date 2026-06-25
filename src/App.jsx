import "./styleCss.css" 
import { useState, useReducer, useEffect } from "react";
const initialTasks=[] 

export default function App(){
  const [todo,setTodo]=useState("")
  const [todos, dispatch] = useReducer(reducer, initialTasks);
  const completedCount = todos.filter(t => t.completed).length;
  
    return(
        <>
        <p> completed todo:{completedCount}</p>
        <Form  todo={todo}
        setTodo={setTodo}
        todos={todos}
dispatch={dispatch}
        />
        </>
    )

  }

function Form ({todo,setTodo,todos,dispatch}) {
 const [editId,setEdetId]=useState(null)
 const [editText, setEditText] = useState("");

 useEffect(() => {
  console.log(todos);
}, [todos]);


function handleAdd(){
  dispatch({
    type:"Add",
    id:todos.length +1,
    text:todo,
    completed:false
  })
  setTodo("")
  
}

function handlecompleted(id) {
    console.log("clicked", id);

  dispatch({
    type: "completed",
    id: id
  })
  console.log(todos)
}


  return(
        <div className="container">
  <div className="input-box">

        <input
        value= {todo}
        onChange={(e)=>setTodo(e.target.value)
          
        }
        />
        <button  disabled={todo === ""} onClick={handleAdd}>Add</button>
        </div>
<ul>
{todos.map(t=>
editId === t.id ? (<li key={t.id}>
  
    <div className="edit-box">
      
      
      <input 
value={editText}
onChange={e=>setEditText(e.target.value)}/>
<button
  onClick={() => {
    dispatch({
      type: "save",
      id: t.id,
      text: editText,
    });
    
    setEditText("");
    setEdetId(null);
  }}
>
  save
</button>
<button onClick={()=>setEdetId(null)}>Cancel</button>
  </div>
</li>):(
 <li key={t.id}>
  <input
    type="checkbox"
    checked={t.completed}
    onChange={() => handlecompleted(t.id)}
  />

  <span className={t.completed ? "style" : "notStyle"}>
    {t.text}
  </span>

  <div>
    <button
      onClick={() =>
        dispatch({
          type: "delete",
          id: t.id,
        })
      }
    >
      delete
    </button>

    <button
      onClick={() => {
        setEdetId(t.id);
        setEditText(t.text);
      }}
    >
      change
    </button>
  </div>
</li>
    
))

}
 

</ul>

        </div>
    )
}
function reducer(state,action){
  switch(action.type){
    case "Add":{
      return [
      ...state,
      {
        id: action.id,
        text: action.text,
        completed:false

      },
    ];

    };
    case "delete":{
     return state.filter(t=>t.id !== action.id)
    }
   case "change":{
return  state.map( t=>t.id === action.id ? {...t,
  text:action.text
}:t)
  
   };
 
   case "save": {
  const newState = state.map((t) =>
    t.id === action.id
      ? { ...t, text: action.text }
      : t
  );

  

  return newState;
};
case "completed":{

  
 const neState=state.map(t=>
  t.id === action.id ?{...t,
    completed: !t.completed}:t)
    return neState
  
}

   default:
  return state;

  }

}