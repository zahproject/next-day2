export const metadata = {
    title: "Auth | My App",
  };
  
  export default function AuthLayout({ children }) {
    return (
      <section className="flex items-center justify-center min-h-screen bg-gray-100">
        {children}
      </section>
    );
  }