import Navbar from "./components/Navbar"


function App() {

  return (
    <div className="h-screen flex flex-col bg-linear-to-t from-[#000000] to-[#002633]">
      {/* navbar  */}
      <Navbar />
      {/* sidebar */}
      {/* response display */}
      <div className="bg-blue-300 flex-1 overflow-auto p-2">d</div>
      {/* reasponse form */}
      <div className="bg-red-300 p-2 h-45">d</div>

    </div>
  )
}

export default App
