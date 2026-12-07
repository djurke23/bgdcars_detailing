import { notFound } from "next/navigation";

// Hvata nepostojeće putanje unutar jezika i prikazuje lokalizovanu 404 stranicu.
export default function CatchAll() {
  notFound();
}
