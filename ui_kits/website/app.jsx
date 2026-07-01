/* mentor site — root app */
function App() {
  return (
    <React.Fragment>
      <Nav />
      <Hero />
      <Stats />
      <Solutions />
      <Testimonials />
      <Clients />
      <MFTeaser />
      <CTA />
      <Footer />
    </React.Fragment>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
