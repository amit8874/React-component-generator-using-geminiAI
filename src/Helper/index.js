import { GoogleGenAI } from "@google/genai";
const GEMINI_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});

export const generativeContent = async (userQuery) => {
    const prompt = promptGenerator(userQuery);
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt ,
    });
    return response;
}

export const promptGenerator = (userQuery) =>{
    return `Create a simple React function component based on this description: "${userQuery}"
        Requiremets: 
        - Use React.createElement instead of JSX syntax
        - Keep it simple, no imports needed
        - Name the function 'GeneratedComponent'
        - Use inline styles as regular Javascript objects
        - Don't use any JSX syntax , use React.createElement insted
        - Don't include any markdoen or code block syntax
        - Don't include any export statements

        Example format: 
        function GeneratedComponent(){
            return React.createElement(
                'div',
                {style: {padding: '10px' } },
                React.createElement(
                    'button',
                    {
                        style: {
                            backgroundColor: 'blue',
                            color: 'white',
                            padding: '10px'
                        },
                        onClick: () => alert('Clicked!')
                    },
                    'Click me'
                )
        
            );
        }
        Return only the component code without any formatting or code block syntax,`;
}

export const purifyCode = (code)=>{

    // remove any import statement 
    code = code.relpace(/import\s+.*?\s*/g,"")
    //remove language specifier
    code = code.relpace(/\/\/\s*language:\s*\w+/g, "")
    // remove any export statements
    code = code.relpace(/export\s+.*?\s*/g,"")


    return code.trim();
}