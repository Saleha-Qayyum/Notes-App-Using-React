import { useState, useEffect  } from 'react'
import { NotebookPen , X } from 'lucide-react';

import React from 'react'

const App = () => {

  const [Title,setTitle]=useState('')
   const [Details,setDetails]=useState('')
   const [Task, setTask] = useState(() => {
  const savedNotes = localStorage.getItem("notes");

  if (savedNotes) {
    return JSON.parse(savedNotes);
  }

  return [];
});
    
     
  function submitHandler(p) {
    p.preventDefault();
    let copyTask=[...Task]
    copyTask.push({Title,Details})
    setTask(copyTask);
    console.log(copyTask)

    setTitle('');
    setDetails('');


  }
     useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(Task));
    }, [Task]);
    
   const DeleteNote=(index)=>{
      const copyTask=[...Task]
      copyTask.splice(index,1)
      setTask(copyTask)
   }
    

  return (
    <>
     <h1 className=' bg-black pt-10 pb-10 text-5xl  flex justify-center gap-7 md:gap-20 text-amber-700'>NOTES APP <span><NotebookPen size={50}  /></span></h1>
    <div className='min-h-[calc(100vh-130px)] lg:flex bg-black text-yellow-100 '>
        
    
      <form className='flex flex-col justify-center md:justify-start items-start lg:w-1/2 gap-5 px-10 py-5' onSubmit={(p)=>{ 
      submitHandler(p) }}
          >
              <h1 className='w-full text-2xl font-bold mb-8  text-center lg:text-left'>Add New Note</h1>
           {/* INPUT HEADING/TITLE */}
         <input 
          type="text" value={Title} onChange={(e)=>setTitle(e.target.value)}
          placeholder="Enter Your Heading"
          className='px-5 py-2 border-2 font-medium rounded-xl  w-full outline-none' />

          {/* DETAILS OF NOTE */}
        <textarea
         placeholder="Enter Your Note"
         id=""
          value={Details} onChange={(e)=>setDetails(e.target.value)}
         className='px-5 py-2 h-30 border-2 font-medium rounded-2xl w-full outline-none'>
         </textarea>

         <button className='text-black font-medium w-full bg-yellow-100 px-5 py-2 rounded-xl active:scale-95 outline-none' > Add Notes</button>
      
      </form>
       <div className="px-10  sm:px-5  py-5 lg:w-1/2 lg:border-l-2  h-full">
          <h1 className='text-2xl font-bold mb-8 text-center lg:text-left'>My Notes</h1>
          <div className=" flex flex-wrap gap-5 items-start justify-center lg:justify-start h-[90%] overflow-auto">
          {Task.map(function(element,index){
            return  <div key={index} className=" relative h-52 w-40  sm:w-36 rounded-xl  p-5 bg-cover text-black bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]">
              <h2 onClick={()=>{
                  DeleteNote(index)
              }}
               className=' cursor-pointer active:scale-95 absolute top-6 rounded-xl right-1 p-1 bg-yellow-700' > <X size={17} /></h2>
               <h3 className='leading-tight font-bold text-xl mt-3'>{element.Title}</h3>
                <p className='mt-7 leading-tight font-medium text-gray-600 '>{element.Details}</p>
               </div>
          })}
          </div>

       </div>
         
    </div>
   
    </>
  )
}

export default App
