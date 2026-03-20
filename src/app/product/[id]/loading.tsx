export default function Loading() {
  return (
    <main className="flex-1">
      <div className="container mx-auto px-4 py-10">
        <div className="grid animate-pulse gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-4 md:grid-cols-[1fr_0.58fr]">
            <div className="panel-card min-h-[520px] rounded-[2.4rem]" />
            <div className="grid gap-4">
              <div className="panel-card min-h-[250px] rounded-[2rem]" />
              <div className="panel-card min-h-[250px] rounded-[2rem]" />
            </div>
          </div>
          <div className="panel-card min-h-[720px] rounded-[2.6rem]" />
        </div>
      </div>
    </main>
  );
}
