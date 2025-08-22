
import { useState, useCallback} from 'react';
import './App.css';

function App() {

  const[Passwordlenght,setpasswordlength] = useState(8);
  const[numberallowed,setnumberallowed]=useState(false);
  const[charallowed,setcharallowed] = useState(false)
  const[password,setpassword] = useState("")

  const passwordgenerator= useCallback(()=>{
   let pass=""
    let Str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()"
    if (numberallowed) Str +="0123456789";
    if (charallowed) Str +="!@##$%^&*";
   for (let i = 0; i <Passwordlenght; i++) {
  const charIndex = Math.floor(Math.random() * Str.length);
  pass += Str.charAt(charIndex);

}
        setpassword(pass);
  }
  , [Passwordlenght, numberallowed,charallowed]);

    window.navigator.clipboard.writeText(password)


  return (
   <>
     <div className=' text-center w-full max-w-md mx-auto shadow-md 
     rounded-l-md px-4 my-8 text-orange-500  bg-gray-600'> 
        
        <h1 className='text-center text-orange my-3'>password generator</h1>
       <div className='flex shadow rounded-lg overflow-hidden mb-4 my-2 py-3'>
        <input 
        type="text"
        value={password}
        placeholder='password'
        className='outline-none w-full py-1 px-2'
 />
        <button className='outline-none text-orange
        py-2 px-3 bg-black'>copy</button>
         
       </div>
        <div className='flex text-sm gap-x-1'>
          <div className='flex items-center gap-x-1'>
            
            <input
             type="range"
             min={6}
             max={100}
             value={Passwordlenght  }
              onChange={(e) =>setpasswordlength(Number(e.target.value))}
            className="w-full " 
            
             />
             <label className='text-white w-full bg-black' >LENGTH :{Passwordlenght}</label>
          </div>
          
        </div>
           <div className="space-y-2 mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={numberallowed}
              onChange={() => setnumberallowed(!numberallowed)}
              className="mr-2 px-2"
            />
            Include Number
          </label>
           <label  htmlFor="charInput"className="flex items-center">
            <input
              type="checkbox"
              checked={charallowed}
              onChange={() => setcharallowed((prev)=>!prev)}
              className="mr-3 py-3"
            />
           charallowed
          </label>

          </div>
           <button
          onClick={passwordgenerator}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors py-2 rounded mb-4"
        >
          Generate Password
        </button>
         <input
          type="text"
          value={password}
          readOnly
          className="w-full p-2 rounded bg-gray-700 text-white"
        />



      </div>
   

    </>
  );
}

export default App;
