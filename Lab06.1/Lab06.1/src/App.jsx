import './App.css'

const AlertBox=({type,message})=>{
  let alertStyle="";
  if(type==="error"){
    alertStyle="bg-red-400";
  }else if(type==="success"){
    alertStyle="bg-green-400";
  }else if(type==="warning"){
    alertStyle="bg-yellow-300";
  }
   return (
    <div className={`p-4 rounded-lg mt-5 ${alertStyle}`}>
      {message}
    </div>
   )
}

function App() {
  
 return (
    <>
      <AlertBox type="error" message="Something went wrong!" />
      <AlertBox type="success" message="Saved successfully!" />
      <AlertBox type="warning" message="Be careful!" />
    </>
  );
}

export default App
