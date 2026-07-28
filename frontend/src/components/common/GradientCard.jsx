export default function GradientCard({
  children,
}) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-xl p-6">
      {children}
    </div>
  );
}