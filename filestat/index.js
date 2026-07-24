import {readFile} from 'node:fs/promises';
import path from 'node:path';

const inputPath= process.argv[2];
const resolvedPath = path.resolve(inputPath);//to get abs path

//fn for file stat

function getFileStats(content){
    return{
        lineCount:content.split('\n').length,
        wordsCount:content.trim().split(/\s+/).length,
        charCount:content.length,
    };
}
//fn for error handling
function errorHandler(err){
    console.error('Error:',err.message);
}
//main function
async function main(){
    console.log(path);
//filepath error handling
if(!inputPath){
    PrintError('Please provide a file path as an argument.');
    return;
}
let content;

try{
    content=await readFile(resolvedPath ,'utf8');

}
catch{
    printError('Failed to read the file:' + inputPath);
    return;
}
const output=getFileStats(content);
console.log('File Name: ' + inputPath);
console.log('Lines:',output.lineCount);
console.log('Words:',output.wordsCount);
console.log('Characters:',output.charCount);


}

await main();


/*Start reading file
↓
While file is being read...
Node can do other work
↓
File finishes
↓
Promise resolves
↓
Continue*/