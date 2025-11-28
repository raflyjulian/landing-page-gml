export default function SectionWrapper({ children, full = false }) {
  return (
    <section className={`w-full ${full ? 'px-0' : 'px-4 md:px-12'} my-16 ${!full && 'max-w-screen-2xl mx-auto'}`}>
      {children}
    </section>
  );
}
