
function App() {
  return (
    // Main portfolio container
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white px-6">

      {/* Introduction */}
      <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-4">
        Hello, World! I'm
      </p>

      {/* Full name */}
      <h1 className="text-4xl md:text-6xl font-bold text-center">
        Vithuran Kankatharan
      </h1>

      {/* Professional title */}
      <h2 className="text-xl md:text-2xl text-slate-400 mt-4 text-center">
        Computer Science Student & Developer
      </h2>

      {/* Short introduction */}
      <p className="text-slate-400 mt-6 text-center max-w-xl">
        Passionate about software development, technology,
        and building meaningful digital experiences.
      </p>

      {/* Temporary portfolio button */}
      <button
        type="button"
        className="mt-8 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium transition-colors"
      >
        Explore My Portfolio
      </button>

    </main>
  )
}

export default App
