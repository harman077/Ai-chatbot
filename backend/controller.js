import ai from "./config/gemini.js";



export const aiAnswer=async(req,res)=>{
console.log("hi");
const prompt=req.body.msg
console.log(prompt);

try {
    
    const response=await ai.interactions.create({
        model:"gemini-3.8-flash",
        input:prompt
    })
    console.log(response.output_text);
    

    res.status(200).json({
        success:true,
        reply:response.output_text
    })

} catch (error) {
    console.log(error);
    res.status(500).json("server error")
    
}
}