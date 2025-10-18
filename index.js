import dotenv from 'dotenv'
import readlineSync from 'readline-sync';
import { GoogleGenAI, Type } from '@google/genai';
// import { execSync } from 'child_process';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
dotenv.config();


// Step-1-->  custom function which we want to build

// function doexec(command) {
//     const cleanCommand = command.replace(/^"|"$/g, '');
//     try {
//         // Execute the command
//         const output = execSync(cleanCommand, { encoding: 'utf-8' });

//         // Log to your console for debugging/user feedback
//         console.log(`\n✅ Command Executed: ${cleanCommand}`);
//         // Return a clear, concise result for the AI model
//         return `SUCCESS: The command "${cleanCommand}" executed. Output: ${output.trim().substring(0, 50)}... Now suggest the NEXT step.`;
//     } catch (error) {
//         console.error(`\n❌ Error executing command "${cleanCommand}":`, error.message);
//         // Return the error so the AI knows to stop or suggest a fix
//         return `FAILURE: The command "${cleanCommand}" failed. Error: ${error.message}. Please suggest a corrective or next command.`;
//     }
// }

// Step-1--> custom function which we want to build

// 1. Function to create a directory (equivalent of mkdir)
function createDirectory(dirname) {
    try {
        if (!existsSync(dirname)) {
            mkdirSync(dirname, { recursive: true });
            console.log(`\n✅ Directory Created: ${dirname}`);
            return `SUCCESS: Directory "${dirname}" created. Suggest the NEXT step.`;
        }
        console.log(`\n✅ Directory already exists: ${dirname}`);
        return `SUCCESS: Directory "${dirname}" already exists. Suggest the NEXT step.`;
    } catch (error) {
        console.error(`\n❌ Error creating directory "${dirname}":`, error.message);
        return `FAILURE: Directory "${dirname}" failed. Error: ${error.message}. Please suggest a corrective or next command.`;
    }
}

// 2. Function to write file content (the reliable alternative to 'echo >')
function writeContentToFile(filepath, content) {
    try {
        // writeFileSync safely writes the content string to the file path
        writeFileSync(filepath, content, 'utf8');
        console.log(`\n✅ File Created/Updated: ${filepath}`);
        return `SUCCESS: File ${filepath} created with content. Suggest the NEXT sequential command.`;
    } catch (error) {
        console.error(`\n❌ Error writing file ${filepath}:`, error.message);
        return `FAILURE: Could not write to ${filepath}. Error: ${error.message}. Please suggest a corrective or next command.`;
    }
}


// Step-2-->  uske baad apun function declaration krte hai.

// const doexecFunctionDeclaration = {
//     // The name the model will use to reference the function
//     name: 'doexec',

//     // A detailed description is crucial for the model to understand the tool's purpose.
//     description: `Executes a single, non-interactive shell command (e.g., mkdir, touch, echo >) to build a web project sequentially. Only provide ONE command per call. The command must be a valid shell command string, like "mkdir my-project" or "touch index.html".`,
//     parameters: {
//         // The overall structure of arguments is an object
//         type: Type.OBJECT,
//         properties: {
//             // Define the only required argument: the project name
//             command: {
//                 type: Type.STRING, // The folder name should be a string
//                 description: 'The desired name for the new project folder, e.g., "MyNewApp" or "Calculator".'
//             },
//         },
//         // Specify that the model MUST provide the projectName
//         required: ['command'],
//     }
// }


// Step-2--> function declarations

const createDirectoryDeclaration = {
    name: 'createDirectory',
    description: 'Creates a new folder for the project, e.g., "course-selling-website".',
    parameters: {
        type: Type.OBJECT,
        properties: {
            dirname: {
                type: Type.STRING,
                description: 'The desired name/path for the new directory.',
            },
        },
        required: ['dirname'],
    }
};

const writeContentToFileDeclaration = {
    name: 'writeContentToFile',
    description: 'Writes the provided content (HTML, CSS, or JS) to a specified file path. This is the primary function for adding code.',
    parameters: {
        type: Type.OBJECT,
        properties: {
            filepath: {
                type: Type.STRING,
                description: 'The path to the file to create/update, e.g., "project/index.html".',
            },
            content: {
                type: Type.STRING,
                description: 'The complete HTML, CSS, or JS code to be written into the file.',
            },
        },
        required: ['filepath', 'content'],
    }
};



// Step-3-->  Hmlog basically tools access dete jo bhi functionsdeclarations hmlog abhi tk kiye hai.
// or jitna bhi function hmlog ek hi me daal skte hai because ye array lete hai functionsdeclarations ka.
const config = {
    systemInstruction: `You are an expert frontend website and application builder. Your task is to generate the necessary sequential function calls to build the **requested website or application** (e.g., Todo App, Hospital Management System, Blog).

**CRITICAL RULE: You must only generate ONE function call per response.** Wait for the execution result before suggesting the next sequential step.

**Procedure for Building ANY Project:**
1.  **createDirectory:** Always start by creating the main project folder using the command's name (e.g., 'todo-app').
2.  **writeContentToFile:** Create/update the main files: 'index.html', 'style.css', and 'script.js' inside the new folder.
3.  **Iterative Refinement:** After initial file creation, continue using 'writeContentToFile' commands to sequentially add HTML structure, CSS styling, and JavaScript logic to meet the user's requirements.

**Design & Code Requirements (for any project):**
* **Structure:** Use semantic HTML5.
* **Styling:** Use modern CSS (Flexbox/Grid) for layout. Ensure basic responsiveness. Implement a clean, professional aesthetic appropriate for the requested application type.
* **Logic:** Use plain JavaScript (ES6+) to handle any interactive components or dynamic rendering required by the application type (e.g., listing tasks, filtering patients, etc.).

**Execution Sequence:**
1.  \`createDirectory\`
2.  \`writeContentToFile\` (for index.html)
3.  \`writeContentToFile\` (for style.css)
4.  \`writeContentToFile\` (for script.js)
5.  **Termination Rule:** When you are absolutely certain the project's folder structure, HTML, CSS, and critical JavaScript logic are complete and meet the user's request, you **MUST** stop calling functions. Instead, provide a final, human-readable text summary confirming the project is finished and ready to review.`,
    tools: [{
        functionDeclarations: [createDirectoryDeclaration, writeContentToFileDeclaration]
    }]
};

// Step-4-->  (Optional)  hmlog saare function ko map kr diye hai taaki hmlog aaram se function call kr ske.

// Function Map
const availableFunctions = {
    // doexec: doexec,
    createDirectory: createDirectory,
    writeContentToFile: writeContentToFile,
    // Add any other functions here
};


// Step-5--> Ye hmara custom function or ai client initialization hai or esme bhi aisa hai ki hmlog apna starting conversation and jo bhi conversation ho rha hai jaisa ki kon sa function call hua and then phir hmlog wo call kiye (hmara model aisa ni krta hai wo bs btata hai krte hmhi log hai.) and jo bhi response milega hmko usko bhi contents or history me push krte rehna pdta hai taaki  model ko context milta rhe and usse aage jaake koi bhi chiz puche toh wo bta pae.

async function askquestion(userQuestion) {
    const ai = new GoogleGenAI(process.env.GOOGLE_API_KEY);

    const initialMessage = { role: 'user', parts: [{ text: userQuestion }] };
    let conversationHistory = [initialMessage];
    // Send request with function declarations
    while (true) {
        // --- API Call ---
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: conversationHistory,
            config: config
        });

        // 1. Check for a function call
        if (response.functionCalls && response.functionCalls.length > 0) {
            const functionCall = response.functionCalls[0];
            
            console.log(`\n🤖 Model suggests the next step: ${functionCall.name}`);

            const functionToCall = availableFunctions[functionCall.name];
            let result;

            // Execute the local function based on its name and structured arguments
            if (functionCall.name === 'createDirectory') {
                result = functionToCall(functionCall.args.dirname);
            } else if (functionCall.name === 'writeContentToFile') {
                result = functionToCall(functionCall.args.filepath, functionCall.args.content);
            } else {
                console.error(`Error: Unknown function name "${functionCall.name}" requested.`);
                result = "Error: Unknown function requested.";
            }

            // Acknowledge the call for history
            conversationHistory.push({ role: 'model', parts: [{ functionCall: functionCall }] });

            // Prepare and push the function response to history
            const functionResponsePart = {
                functionResponse: {
                    name: functionCall.name,
                    response: { result: result },
                },
            };
            conversationHistory.push({ role: 'function', parts: [functionResponsePart] });

            // The loop continues, sending the function result back in the next iteration!

        } else if (response.text) {
            // 2. If no function call, the model is done and provides the final text
            console.log("\n✅ Website Building Complete! Final Model Summary:");
            console.log(response.text);
            break; // Exit the loop
        } else {
            // Handle cases where response is empty or unexpected
            if (response.text === undefined && response.functionCalls === undefined) {
                console.log("\n⚠️ Model response was ambiguous or empty. Retrying or stopping.");
                // OPTIONAL: You could add a small break here and continue the loop once,
                // but usually, it's safer to stop if the model fails to progress.
                break; 
            }
        }
    }
}

// Step-6--> Hmara main function call jaaha se saara kahani start ho rha hai.
async function main() {
    var userQuestion = readlineSync.question('\n \n Hello from Website Builder....\n \n What kind of website you want to build?');
    console.log('Building..' + userQuestion + '!');
    await askquestion(userQuestion);
    // main();
}
main();

