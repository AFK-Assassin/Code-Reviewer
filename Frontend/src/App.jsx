import React from 'react';
import { useState } from 'react';
import './App.css';
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-javascript";
import axios from 'axios';
import Markdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import "highlight.js/styles/github-dark.css";
import * as EditorModule from "react-simple-code-editor";

const Editor = EditorModule.default.default;



const App = () => {
  
  const [code, setCode] = useState(`function sum (){
  return 1 + 1
  }`)
  
  const [review, setReview] = useState('')

 async function reviewCode(){
  try{

    const response = await axios.post('http://localhost:3000/ai/get-review',{code})
    
    setReview(response.data)
  }catch(error){
    console.error(error);
    setReview("failed to generate review")
  }

  }


  return (
    <>
    <main>
      <div className="left">
        <div className="code">
          <Editor 
            value = {code}
            onValueChange={code => setCode(code)}
            highlight={code => Prism.highlight(code, Prism.languages.javascript,"javascript")}
            padding = {10}
            style={{
              fontFamily: '"Fira Code", monospace',
               fontSize: 16,
               minHeight: "100%",
               width: "100%",    
               border : "1px solid rgb(221, 229, 236)",
               borderRadius:"1rem"

            }}

          />
        </div>
        <div 
        className="review-btn"
        onClick={reviewCode}
        >Review</div>
      </div>
      <div className="right">
        <Markdown  rehypePlugins= {[rehypeHighlight]}>
          {review}</Markdown>
      </div>
    </main>
    </>
  )
}


export default App