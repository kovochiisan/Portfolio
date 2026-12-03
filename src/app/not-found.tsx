import Link from "next/link";
export default function NotFound() {
  return <main className="v2-case container"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>That page is missing.</h1><p className="v2-muted">Return to the portfolio to explore my work.</p><Link href="/" className="button button-primary">Back to portfolio</Link></main>;
}
