import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Keep your portfolio yours</h1>
      <p>Fake agencies reuse models' pictures. Check where yours are being used.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Keep your contracts and releases handy.</small></p>
    </main>
  );
}
