export default function Card({ children, className = "", as: Tag = "div" }) {
  return <Tag className={`cx-card p-6 ${className}`}>{children}</Tag>;
}
