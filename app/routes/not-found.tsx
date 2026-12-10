/**
 * Any address no other route takes. Without a match React Router renders the
 * error page but skips the root loader, so it wouldn't know the language.
 */
export function loader() {
  throw new Response("Not Found", { status: 404 });
}

// Keeps this a page: without a component it would be a resource route, and
// visitors would get the bare response
export default function NotFound() {
  return null;
}
