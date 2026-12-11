import  { useState } from 'react'
import axios from 'axios'
const ChatbotPage1 = () => {
    const [text,setText]=useState("")
    const [geminiAnswer,setAnswer]=useState("")

    const genrate=async()=>{
        console.log("hi");
        
        try {
        const getAnswer= await axios.post("http://localhost:4000/prompt",{msg:text})

        console.log(getAnswer.data);
        setAnswer(getAnswer.data.reply)

        } catch (error) {
            console.log(error);
            
        }
    }
  return (
    <div>
      
      <input type="text" onChange={(e)=>setText(e.target.value)} value={text} />
      
       <button style={{backgroundColor:"black", borderRadius:"15px" ,color:'white'}} onClick={genrate}>Generate</button>
       <textarea name="answer" value={geminiAnswer}></textarea>

    </div>
  )
}

export default ChatbotPage1
