import React from 'react'
import './App.css'
import Prism from "prismjs"
import "prismjs/themes/prism-tomorrow.css"
import "prismjs/components/prism-javascript"
import { useState } from 'react'
import * as EditorModule from "react-simple-code-editor";

const Editor = EditorModule.default.default;



const App = () => {
  
  const [code, setCode] = useState(`function sum (){
  return 1 + 1
  }`)


  return (
    <>
    <main>
      <div className="left">
        <div className="code">
          <Editor 
            value = {code}
            onValueChange={code => setCode(code)}
            highlight={code => Prism.highlight(code, Prism.languages.javascript,"javascript")}
           style={{
            fontFamily:'monospace',
            fontSize: 16,
            minHeight : "100%",
            width : "100%",
            border: "1px solid #ddd",
            borderRadius: "1rem",
            padding :"10px"
            
            }}

          />
        </div>
        <div className="review-btn">Review</div>
      </div>
      <div className="right"></div>
    </main>
    </>
  )
}


export default App