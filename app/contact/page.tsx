export default function Contact() {
  return (
    <main style={{ padding: "2rem" }}>
      <h2>Contáctanos</h2>
      <form>
        <label>Nombre:<br/><input type="text" name="name" /></label><br/>
        <label>Email:<br/><input type="email" name="email" /></label><br/>
        <label>Mensaje:<br/><textarea name="message" /></label><br/>
        <button type="submit">Enviar</button>
      </form>
    </main>
  );
}