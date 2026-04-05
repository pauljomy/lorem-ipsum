import data from "./data";
import { useState } from "react";
import { nanoid } from "nanoid";

const App = () => {
  const [text, setText] = useState([]);
  const [count, setCount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setText(data.slice(0, +count));
  };

  return (
    <div className="flex flex-col min-h-screen items-center mt-26 ">
      <h2 className="uppercase text-2xl mb-4">tired of boring lorem ipsum?</h2>
      <div className=" flex items-center gap-3 justify-center">
        <form onSubmit={handleSubmit} className="flex gap-3 items-center mb-12">
          <label htmlFor="amount">Paragraph: </label>
          <input
            className="border"
            type="number"
            id="amount"
            name="amount"
            value={count}
            min="1"
            step="1"
            max="8"
            onChange={(e) => setCount(e.target.value)}
          />
          <button
            className="bg-green-500 px-2 py-1 text-white rounded-sm cursor-pointer"
            type="submit"
          >
            Generate
          </button>
        </form>
      </div>
      <div>
        {text.map((item) => {
          return (
            <p className="px-3 py-2 w-150 leading-8 mb-6" key={nanoid()}>
              {item}
            </p>
          );
        })}
      </div>
    </div>
  );
};

export default App;
