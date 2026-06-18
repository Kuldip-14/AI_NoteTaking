import Navbar from "@/components/common/navbar";

export default function HomePage() {
return (
<> <Navbar />


  <main className="max-w-4xl mx-auto px-4 py-20 text-center">
    <h1 className="text-4xl font-bold">
      AI_NoteTaking App
    </h1>

    <p className="mt-4 text-muted-foreground">
      Secure note sharing with
      password protection,
      one-time access links,
      and expiry controls.
    </p>
  </main>
</>


);
}
