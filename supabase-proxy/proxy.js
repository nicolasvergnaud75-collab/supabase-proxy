import net from "net";

const TARGET_HOST = "db.rbsxkbeggpdrthtzqjbm.supabase.co";
const TARGET_PORT = 5432;

const server = net.createServer((client) => {
  const target = net.connect({
    host: TARGET_HOST,
    port: TARGET_PORT,
    family: 6   // force IPv6 upstream (Fly supports it)
  });

  client.pipe(target);
  target.pipe(client);
});

server.listen(5432, "0.0.0.0", () => {
  console.log("🔌 IPv4-only PostgreSQL proxy ready on 0.0.0.0:5432");
});

