// Hidden field that people never see and never fill in. Bots do, so the server
// treats a filled value as spam.
export default function Honeypot({ name = "website" }: { name?: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
    >
      <label htmlFor={name}>Leave this field empty</label>
      <input
        id={name}
        name={name}
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}
