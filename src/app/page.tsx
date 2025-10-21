export default function Page() {
  return (
    <main className="m-10">
      <h1 className="text-3xl font-bold">Enterprise Ops for Agility CMS</h1>
      <p className="mt-4">This app provides enterprise operations capabilities to Agility CMS.</p>
      <p className="mt-2">
        See the app definition file{" "}
        <a className="text-blue-500 hover:text-blue-600" href="/.well-known/agility-app.json">
          here
        </a>
        .
      </p>
    </main>
  )
}
