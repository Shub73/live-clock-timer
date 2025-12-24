import Clock from "./components/Clock";
import Timer from "./components/Timer";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <Clock />
      <Timer />
    </div>
  );
}

export default App;
