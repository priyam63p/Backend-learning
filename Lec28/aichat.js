const { GoogleGenAI }=require ("@google/genai");

const ai = new GoogleGenAI({apiKey:`GEMINI_API_KEY`});

async function main(contents) {
  const interaction = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents:  contents 
  });
  return interaction.text;
}



module.exports=main