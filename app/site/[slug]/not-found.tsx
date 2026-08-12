export default function PreviewNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-8">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-slate-800">Preview not found</h1>
        <p className="mt-2 text-slate-500">This link doesn&apos;t match a generated preview. Double-check the URL.</p>
      </div>
    </main>
  );
}
