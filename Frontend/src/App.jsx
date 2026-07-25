import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css";
import EditorModule from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import axios from 'axios';
import './App.css'

const Editor = EditorModule.default || EditorModule;

function App() {
  const [count, setCount] = useState(0)
  const[code,setCode]=useState(`function add(a, b) {
  return a + b;
}`)
const [review,setReview]=useState("");


  useEffect(() => {
    prism.highlightAll();
  }, [])

  async function reviewCode(){
    const response = await axios.post('http://localhost:3000/ai/get-review', { code });
    setReview(response.data);
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="code">
           <Editor
            value={code}
            onValueChange={code=>setCode(code)}
            highlight={code => prism.highlight(code, prism.languages.javascript,"javascript")}
            padding={10}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 12,
              border: "1px solid #ddd",
              borderRadius: "5px",
              height:" 100%",
              width: "100%"
            }}
            />
          </div>
          <div onClick={reviewCode} className="review">Review</div>
        </div>
        <div className="right">
          <Markdown>{review}</Markdown>
        </div>
      </main>
    </>
  )
}


export default App
