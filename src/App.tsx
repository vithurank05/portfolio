
import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { navigationItems } from "./data/navigation";
import { profile } from "./data/profile";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">

      {/* Accessibility: skip navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-white dark:focus:text-background"
      >
        Skip to main content
      </a>

      {/* Main navigation */}
      <Navbar />

      {/* Main website content */}
      <main id="main-content" tabIndex={-1}>

        {/* Permanent hero section */}
        <Hero />

        {/* Temporary portfolio sections */}
        {navigationItems.slice(1).map((item, index) => (
          <section
            key={item.id}
            id={item.id}
            className={`flex min-h-screen flex-col items-center justify-center border-t border-border px-6 py-20 text-center ${
              index % 2 === 0
                ? "bg-surface"
                : "bg-background"
            }`}
          >
            <p className="mb-4 font-mono text-sm text-accent">
              SECTION {String(index + 2).padStart(2, "0")}
            </p>

            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              {item.label}
            </h2>

            <p className="mt-4 text-muted">
              Content coming in an upcoming development phase.
            </p>
          </section>
        ))}

      </main>

      {/* Temporary footer */}
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.fullName}
      </footer>

    </div>
  );
}

export default App;
