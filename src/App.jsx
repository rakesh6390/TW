// App.jsx
import { useState,useRef } from "react";
import "./App.css";
import { Button } from "./components/buttons";
import { Input } from "./components/Input";
import { Otp } from "./components/otp";

function App() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="bg-blue-200 w-screen h-screen">
      {/* ✅ Controlled Input */}
      <Input
        type="text"
        placeholder="Type something..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      {/* ✅ Button */}
      <Button
        disabled={!inputValue} // disabled if empty
        onClick={() => alert(`You typed: ${inputValue}`)}
      >
        Submit
      </Button>

      <Otp
  reference={null}        
  onDone={() => console.log("OTP changed")}
 />


    </div>
    
  );
}

export default App;
