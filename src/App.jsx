function App() {
  return (
    <div>
      <div className="flex items-center justify-between h-12 bg-slate-900 text-white px-4">
        <div className="font-bold">logo</div>
        <div className="flex gap-2">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 text-white p-6 gap-4 text-center font-semibold">
        <div className="bg-slate-500 rounded p-4 hover:bg-slate-700">Feature 1</div>
        <div className="bg-slate-500 rounded p-4 hover:bg-slate-700">Feature 2</div>
        <div className="bg-slate-500 rounded p-4 hover:bg-slate-700">Feature 3</div>
        <div className="bg-slate-500 rounded p-4 hover:bg-slate-700">Feature 4</div>  
        <div className="bg-slate-500 rounded p-4 hover:bg-slate-700">Feature 5</div>
        <div className="bg-slate-500 rounded p-4 hover:bg-slate-700 ">Feature 6</div>
      </div>
    </div>
  );
}
export default App;
