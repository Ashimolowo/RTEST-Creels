import './App.css';
import Application from './components/application/application';
import Counter2 from './components/counter2/conter2';
import { Skills2 } from './components/skills2/skills2';

function App() {
  const skills2 = ["HTML", "CSS", "JavaScript"];
  return (
    <>
      {/* <Application />
      <Skills2 skills2={skills2} /> */}
      <Counter2 />
    </>
  );
}

export default App;

